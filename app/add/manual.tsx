import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Image, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { FormField } from '../../src/components/FormField';
import { Icon } from '../../src/components/Icon';
import { ManualGridEditor } from '../../src/components/ManualGridEditor';
import { Screen } from '../../src/components/Screen';
import {
  emptyManualForm,
  formatSavedDate,
  splitIngredientText,
  type ManualItemRow,
  type Recipe,
} from '../../src/data';
import { useRecipes } from '../../src/store';
import { styles } from '../../src/styles';
import { colors } from '../../src/theme';

export default function ManualFormScreen() {
  const { editId } = useLocalSearchParams<{ editId?: string }>();
  const { addRecipe, getRecipe, updateRecipe } = useRecipes();
  const [manualForm, setManualForm] = useState(emptyManualForm);
  const nextStepId = useRef(0);
  const editingRecipe = editId ? getRecipe(editId) : undefined;
  const isEditing = Boolean(editingRecipe);
  const servingsText = manualForm.servings.trim();
  const servings = servingsText ? Number(servingsText) : undefined;
  const servingsInvalid = Boolean(servingsText) && (
    !/^\d+$/.test(servingsText) || !Number.isSafeInteger(servings) || Number(servings) < 1
  );

  useEffect(() => {
    if (!editingRecipe) {
      setManualForm(emptyManualForm);
      return;
    }

    const toRows = (items: string[], field: 'ingredient' | 'seasoning') =>
      items.length
        ? items.map((item, index) => {
            const parsed = splitIngredientText(item);
            return {
              id: `${field}-${index}`,
              name: parsed.name,
              amount: parsed.amount,
            };
          })
        : [{ id: `${field}-0`, name: '', amount: '' }];

    setManualForm({
      title: editingRecipe.title,
      category: editingRecipe.category,
      servings: editingRecipe.servings?.toString() ?? '',
      photo: editingRecipe.photo ?? null,
      ingredients: toRows(editingRecipe.ingredients, 'ingredient'),
      seasonings: toRows(editingRecipe.seasonings, 'seasoning'),
      steps: editingRecipe.steps.length
        ? editingRecipe.steps.map((text, index) => ({ id: `step-${index}`, text }))
        : [{ id: 'step-0', text: '' }],
      memo: editingRecipe.memo,
      tags: editingRecipe.tags.join(' '),
    });
  }, [editingRecipe]);

  const pickPhoto = async () => {
    if (Platform.OS !== 'web') {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        return;
      }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]?.uri) {
      return;
    }

    setManualForm((current) => ({ ...current, photo: result.assets[0].uri }));
  };

  const updateManualRows = (
    field: 'ingredients' | 'seasonings',
    rowId: string,
    key: 'name' | 'amount',
    value: string,
  ) => {
    setManualForm((current) => ({
      ...current,
      [field]: current[field].map((row) => (row.id === rowId ? { ...row, [key]: value } : row)),
    }));
  };

  const addManualRow = (field: 'ingredients' | 'seasonings') => {
    setManualForm((current) => ({
      ...current,
      [field]: [
        ...current[field],
        { id: `${field}-${Date.now()}-${current[field].length}`, name: '', amount: '' },
      ],
    }));
  };

  const removeManualRow = (field: 'ingredients' | 'seasonings', rowId: string) => {
    setManualForm((current) => ({
      ...current,
      [field]: current[field].filter((row) => row.id !== rowId),
    }));
  };

  const createManualRecipe = () => {
    if (!manualForm.title.trim() || servingsInvalid) {
      return;
    }

    const toList = (rows: ManualItemRow[]) =>
      rows
        .map((row) => [row.name.trim(), row.amount.trim()].filter(Boolean).join(' '))
        .filter(Boolean);
    const recipe: Recipe = {
      id: editingRecipe?.id ?? Date.now().toString(),
      title: manualForm.title.trim(),
      category: manualForm.category.trim() || '기타',
      servings,
      tags: manualForm.tags
        .split(/[,\s]+/)
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => (item.startsWith('#') ? item : `#${item}`)),
      ingredients: toList(manualForm.ingredients),
      seasonings: toList(manualForm.seasonings),
      steps: manualForm.steps.map((step) => step.text.trim()).filter(Boolean),
      memo: manualForm.memo.trim(),
      image: editingRecipe?.image ?? '🍳',
      photo: manualForm.photo ?? undefined,
      sourceType: editingRecipe?.sourceType ?? 'manual',
      favorite: editingRecipe?.favorite ?? false,
      addedAt: editingRecipe?.addedAt ?? formatSavedDate(new Date()),
      cookTime: editingRecipe?.cookTime,
      rating: editingRecipe?.rating,
      sourceUrl: editingRecipe?.sourceUrl,
    };

    if (isEditing) {
      updateRecipe(recipe);
    } else {
      addRecipe(recipe);
    }
    setManualForm(emptyManualForm);
    router.replace(`/recipe/${recipe.id}`);
  };

  return (
    <Screen back title={isEditing ? '레시피 수정' : '레시피 추가'}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.screenDescription, styles.manualScreenDescription]}>
          {isEditing
            ? '재료, 양념, 조리 순서와 메모를 수정해 나만의 레시피를 업데이트하세요.'
            : '메모처럼 적어도 번호와 태그가 자동 정리되는 개인 레시피 작성 화면입니다.'}
        </Text>
        <View style={styles.formCard}>
          <Pressable
            style={[styles.photoUploadCard, manualForm.photo ? styles.photoUploadCardFilled : null]}
            onPress={pickPhoto}
            accessibilityRole="button"
            accessibilityLabel={manualForm.photo ? '사진 변경' : '사진 등록'}
          >
            {manualForm.photo ? (
              <>
                <Image source={{ uri: manualForm.photo }} style={styles.photoUploadPreview} />
                <View style={styles.photoUploadFooter}>
                  <Text style={styles.photoUploadAction}>사진 변경</Text>
                  <Pressable
                    hitSlop={8}
                    onPress={(event) => {
                      event.stopPropagation();
                      setManualForm((current) => ({ ...current, photo: null }));
                    }}
                  >
                    <Text style={styles.photoUploadRemove}>삭제</Text>
                  </Pressable>
                </View>
              </>
            ) : (
              <View style={styles.photoUploadPlaceholder}>
                <View style={styles.photoUploadIcon}>
                  <Icon name="plus" size={22} color={colors.primaryDeep} strokeWidth={2.4} />
                </View>
                <Text style={styles.photoUploadTitle}>사진 등록</Text>
                <Text style={styles.photoUploadDescription}>
                  레시피 사진을 올리면 카드와 상세 화면에 함께 보여요.
                </Text>
              </View>
            )}
          </Pressable>
          <FormField label="제목">
            <TextInput
              style={styles.input}
              value={manualForm.title}
              onChangeText={(value) => setManualForm((current) => ({ ...current, title: value }))}
              placeholder="예: 김치찌개"
              placeholderTextColor={colors.placeholder}
            />
          </FormField>
          <FormField label="카테고리">
            <TextInput
              style={styles.input}
              value={manualForm.category}
              onChangeText={(value) => setManualForm((current) => ({ ...current, category: value }))}
              placeholder="예: 한식"
              placeholderTextColor={colors.placeholder}
            />
          </FormField>
          <FormField label="인분 (선택)">
            <View style={styles.servingsInputRow}>
              <TextInput
                accessibilityLabel="인분"
                accessibilityHint="1 이상의 인원수를 입력하세요. 비워두어도 됩니다."
                style={[styles.input, styles.servingsInput]}
                value={manualForm.servings}
                onChangeText={(value) => setManualForm((current) => ({ ...current, servings: value }))}
                keyboardType="number-pad"
                inputMode="numeric"
                placeholder="예: 2"
                placeholderTextColor={colors.placeholder}
              />
              <Text style={styles.servingsUnit}>인분</Text>
            </View>
            {servingsInvalid ? (
              <Text style={styles.fieldError} accessibilityLiveRegion="polite">
                인분은 1 이상의 정수로 입력해주세요.
              </Text>
            ) : null}
          </FormField>
          <FormField label="재료">
            <ManualGridEditor
              rows={manualForm.ingredients}
              namePlaceholder="예: 돼지고기"
              amountPlaceholder="예: 500g"
              onNameChange={(rowId, value) => updateManualRows('ingredients', rowId, 'name', value)}
              onAmountChange={(rowId, value) =>
                updateManualRows('ingredients', rowId, 'amount', value)
              }
              onAddRow={() => addManualRow('ingredients')}
              onRemoveRow={(rowId) => removeManualRow('ingredients', rowId)}
            />
          </FormField>
          <FormField label="양념">
            <ManualGridEditor
              rows={manualForm.seasonings}
              namePlaceholder="예: 고추장"
              amountPlaceholder="예: 2큰술"
              onNameChange={(rowId, value) => updateManualRows('seasonings', rowId, 'name', value)}
              onAmountChange={(rowId, value) =>
                updateManualRows('seasonings', rowId, 'amount', value)
              }
              onAddRow={() => addManualRow('seasonings')}
              onRemoveRow={(rowId) => removeManualRow('seasonings', rowId)}
            />
          </FormField>
          <FormField label="조리 순서">
            <View style={styles.manualSteps}>
              {manualForm.steps.map((step, index) => (
                <View key={step.id} style={styles.manualStepCard}>
                  <View style={styles.manualStepHeader}>
                    <Text style={styles.manualStepLabel}>{index + 1}단계</Text>
                    {manualForm.steps.length > 1 ? (
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`${index + 1}단계 삭제`}
                        style={styles.manualStepDelete}
                        onPress={() =>
                          setManualForm((current) => ({
                            ...current,
                            steps: current.steps.length > 1
                              ? current.steps.filter((item) => item.id !== step.id)
                              : current.steps,
                          }))
                        }
                      >
                        <Text style={styles.photoUploadRemove}>삭제</Text>
                      </Pressable>
                    ) : null}
                  </View>
                  <TextInput
                    accessibilityLabel={`${index + 1}단계 조리 설명`}
                    style={[styles.input, styles.textArea, styles.manualStepInput]}
                    multiline
                    value={step.text}
                    onChangeText={(text) =>
                      setManualForm((current) => ({
                        ...current,
                        steps: current.steps.map((item) =>
                          item.id === step.id ? { ...item, text } : item,
                        ),
                      }))
                    }
                    placeholder={index === 0 ? '예: 재료를 먹기 좋은 크기로 손질해주세요.' : '다음 조리 방법을 입력해주세요.'}
                    placeholderTextColor={colors.placeholder}
                  />
                </View>
              ))}
              <Pressable
                accessibilityRole="button"
                style={styles.manualStepAddButton}
                onPress={() => {
                  const id = `new-step-${nextStepId.current++}`;
                  setManualForm((current) => ({
                    ...current,
                    steps: [...current.steps, { id, text: '' }],
                  }));
                }}
              >
                <Icon name="plus" size={16} color={colors.primaryDeep} strokeWidth={2.4} />
                <Text style={styles.manualGridAddText}>단계 추가</Text>
              </Pressable>
            </View>
          </FormField>
          <FormField label="태그">
            <TextInput
              style={styles.input}
              value={manualForm.tags}
              onChangeText={(value) => setManualForm((current) => ({ ...current, tags: value }))}
              placeholder="#간단 #매운맛"
              placeholderTextColor={colors.placeholder}
            />
          </FormField>
          <FormField label="메모">
            <TextInput
              style={[styles.input, styles.textArea]}
              multiline
              value={manualForm.memo}
              onChangeText={(value) => setManualForm((current) => ({ ...current, memo: value }))}
              placeholder="예: 나는 설탕 조금 줄임"
              placeholderTextColor={colors.placeholder}
            />
          </FormField>
          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
            onPress={createManualRecipe}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>{isEditing ? '수정 저장' : '레시피 저장'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Screen>
  );
}

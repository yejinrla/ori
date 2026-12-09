import { ScrollView, Text, View } from 'react-native';

import { Duck } from '../../src/components/Duck';
import { Icon } from '../../src/components/Icon';
import { Screen } from '../../src/components/Screen';
import { useRecipes } from '../../src/store';
import { styles } from '../../src/styles';
import { colors } from '../../src/theme';

const menuItems = ['저장한 레시피', '즐겨찾기', '요리 기록', '알림 설정', '앱 정보'];

export default function MyPageScreen() {
  const { recipes } = useRecipes();
  const favoriteCount = recipes.filter((recipe) => recipe.favorite).length;

  return (
    <Screen title="마이페이지">
      <ScrollView contentContainerStyle={styles.mypageContent} showsVerticalScrollIndicator={false}>
        <View style={styles.mypageProfile}>
          <View style={styles.mypageAvatar}>
            <Duck size={62} />
          </View>
          <View style={styles.mypageProfileText}>
            <Text style={styles.mypageName}>나의 요리 노트</Text>
            <Text style={styles.mypageSubtitle}>오늘도 맛있는 한 끼!</Text>
          </View>
        </View>

        <View style={styles.mypageStatsRow}>
          <View style={styles.mypageStat}>
            <Text style={styles.mypageStatValue}>{recipes.length}</Text>
            <Text style={styles.mypageStatLabel}>저장한 레시피</Text>
          </View>
          <View style={styles.mypageStat}>
            <Text style={styles.mypageStatValue}>{favoriteCount}</Text>
            <Text style={styles.mypageStatLabel}>즐겨찾기</Text>
          </View>
        </View>

        <View style={styles.mypageMenu}>
          {menuItems.map((item, index) => (
            <View
              key={item}
              style={[styles.mypageMenuItem, index === menuItems.length - 1 && styles.mypageMenuItemLast]}
            >
              <Text style={styles.mypageMenuText}>{item}</Text>
              <Icon name="chevron" size={16} color={colors.muted} strokeWidth={2.2} />
            </View>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

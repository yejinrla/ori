import type { Recipe } from './data';

type KitchenLetter = {
  id: string; sender: string; title: string; body: string;
} & ({ kind: 'tip' } | { kind: 'recipe'; recipe: Recipe });

// 첫 방문을 위한 편지. 추후 실제 수신 데이터와 연결할 때도 본문과 레시피를 구분한다.
export const kitchenLetters: KitchenLetter[] = [
  {
    id: 'welcome', kind: 'tip', sender: '주방 오리', title: '작은 주방에 온 걸 환영해요',
    body: '안녕! 이 주방에서 함께 요리하게 되어 반가워요.\n\n맛있게 먹은 음식도, 다음에 다시 만들고 싶은 요리도 레시피 북에 담아보세요. 오른쪽 책에는 지금까지 모은 레시피 수가 적혀 있어요.\n\n여기에는 요리 팁과 이웃 오리의 레시피 편지를 준비해뒀어요. 오늘도 맛있는 하루 보내요!',
  },
  {
    id: 'crispy-potato', kind: 'tip', sender: '주방 오리', title: '감자구이를 더 바삭하게 만드는 작은 팁',
    body: '감자를 썬 뒤 찬물에 잠깐 담가 겉면의 전분을 헹궈보세요.\n\n키친타월로 물기를 충분히 닦은 다음 오일을 얇게 묻혀 구우면 더 바삭한 식감을 즐길 수 있어요.\n\n팬이나 에어프라이어에 너무 빽빽하게 담지 않는 것도 잊지 마세요!',
  },
  {
    id: 'tomato-egg', kind: 'recipe', sender: '도토리 오리', title: '나의 아침 토마토 달걀볶음을 보내요',
    body: '바쁜 아침에 자주 만드는 요리예요. 토마토가 촉촉해서 밥 위에 올려도 맛있답니다. 마음에 들면 레시피 북에 담아주세요!',
    recipe: {
      id: 'letter-tomato-egg', title: '도토리 오리의 토마토 달걀볶음', category: '중식', servings: 2,
      cookTime: '10분', tags: ['#간단', '#아침'], ingredients: ['토마토 2개', '달걀 3개', '대파 1/2대'],
      seasonings: ['식용유 1큰술', '소금 약간', '설탕 1작은술'],
      steps: ['토마토는 먹기 좋은 크기로 썰고, 달걀은 소금과 함께 풀어주세요.', '팬에 식용유를 두르고 달걀을 부드럽게 볶아 잠시 덜어두세요.', '같은 팬에서 대파와 토마토를 볶다가 설탕을 넣어주세요.', '달걀을 다시 넣고 가볍게 섞은 뒤 소금으로 간을 맞춰주세요.'],
      memo: '도토리 오리가 보내온 첫 레시피. 달걀은 너무 오래 익히지 않으면 부드러워요.',
      image: '🍅', sourceType: 'manual', favorite: false, addedAt: '',
    },
  },
];

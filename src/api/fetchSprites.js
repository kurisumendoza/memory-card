const proxy = 'https://corsproxy.io/?';
const url = 'https://ragnapi.com/api/v1/old-times/monsters/';

const MONSTER_IDS = {
  EASY: [1002, 1031, 1113, 1242, 1062],
  NORMAL: [1007, 1063, 1050, 1011, 1004, 1005, 1051, 1018, 1014],
  HARD: [
    1096, 1138, 1109, 1179, 1120, 1111, 1246, 1035, 1261, 1101, 1156, 1191,
    1100, 1110, 1388,
  ],
};

const fetchSprite = async (difficultyLabel) => {
  const monstersToFetch = MONSTER_IDS[difficultyLabel.toUpperCase()];
  try {
    const res = await Promise.all(
      monstersToFetch.map(async (id) => {
        const res = await fetch(proxy + url + id);

        const data = await res.json();
        return { sprite: data.gif, name: data.monster_info };
      })
    );

    return res;
  } catch (error) {
    console.error('hello:', error);
  }
};

export default fetchSprite;

// const proxy = 'https://corsproxy.io/?';
const proxy = 'https://cors-anywhere.herokuapp.com/';
const url = 'https://ragnapi.com/api/v1/old-times/monsters/';

const MONSTER_IDS = {
  EASY: [1002, 1004, 1007, 1011, 1014],
  NORMAL: [1049, 1051, 1063, 1066, 1101, 1104, 1107, 1109, 1138, 1179],
  HARD: [
    1002, 1004, 1007, 1011, 1014, 1049, 1051, 1063, 1066, 1101, 1104, 1107,
    1109, 1138, 1179,
  ],
};

const fetchSprite = async (difficultyLabel) => {
  const monstersToFetch = MONSTER_IDS[difficultyLabel.toUpperCase()];
  try {
    const res = await Promise.all(
      monstersToFetch.map(async (id) => {
        const res = await fetch(proxy + url + id);

        if (!res.ok) {
          throw new Error('Failed to fetch sprite!');
        }

        const data = await res.json();
        return { sprite: data.gif, name: data.monster_info };
      })
    );

    return res;
  } catch (error) {
    console.error(error);
  }
};

export default fetchSprite;

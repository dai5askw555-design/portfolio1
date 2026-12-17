
const Loading = document.querySelector('#loading');
const LoadScreen = document.querySelector('#loading-screen');
const LoadText = document.querySelector('#loading p');

const Loadleft = document.querySelector('#loading-left');
const Loadright = document.querySelector('#loading-right');

const keyframes = {
    transform:['scaleX(1)','scaleX(0)'],
};
const options = {
    duration:1300,
    easing:'ease',
    fill:'forwards',
};

window.addEventListener('load', () => {
  // 1. 一番遅く終わるアニメーションだけ変数に入れておく
  Loading.animate(
    {
      opacity:[1,0],
      visibility: 'hidden',
    },
    {
      duration: 2000,
      delay: 1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  LoadScreen.animate(
    {
      translate: ['0 100vh', '0 0', '0 -100vh'],
    },
    {
      duration: 2000,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  const loadingAnim = LoadText.animate(
    {
      opacity:[1,0],
    },
    {
      duration: 1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  // 2. Loading のアニメーション完了後に左右を開く
  loadingAnim.finished.then(() => {
    Loadleft.animate(keyframes, options);
    Loadright.animate(keyframes, options);
  });
});

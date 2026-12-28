// A scene for pages made to be read: almost gone behind the reading column
const createArticleScene = (scene, column) => () => {
  let width = 0;
  let height = 0;
  const draw = (ctx, t, dt, colors) => {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    scene(ctx, width, height, t, colors, 0.8);
    ctx.restore();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = 1;
    const margin = (width - column) / 2;
    if (margin > 60) {
      const fade = ctx.createLinearGradient(margin - 60, 0, width - margin + 60, 0);
      fade.addColorStop(0, 'rgba(0,0,0,0)');
      fade.addColorStop(0.1, 'rgba(0,0,0,0.88)');
      fade.addColorStop(0.9, 'rgba(0,0,0,0.88)');
      fade.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fade;
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.85)';
    }
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
  };
  return { resize: (w, h) => { width = w; height = h; }, draw };
};

export default createArticleScene;

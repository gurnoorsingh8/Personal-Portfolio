import './WindowFrame.css';

function WindowFrame({ title, children }) {
  return (
    <div className="window-frame">
      <div className="window-frame__titlebar">
        <span className="window-frame__title">{title}</span>
        <div className="window-frame__controls">
          <span className="window-frame__btn window-frame__btn--close">✕</span>
        </div>
      </div>
      <div className="window-frame__body">
        {children}
      </div>
    </div>
  );
}

export default WindowFrame;
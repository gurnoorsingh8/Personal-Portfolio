import './FolderIcon.css';
import folderImg from '../../assets/folder.png';

function FolderIcon({ label, onClick }) {
  return (
    <div className="folder-icon" onClick={onClick}>
      <img src={folderImg} alt="folder" className="folder-icon__img" />
      <span className="folder-icon__label">{label}</span>
    </div>
  );
}

export default FolderIcon;
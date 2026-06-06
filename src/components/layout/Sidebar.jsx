import FolderIcon from '../ui/FolderIcon';
import { navItems } from '../../data/portfolioData';
import './Sidebar.css';

function Sidebar({ position }) {
  const leftItems = navItems.slice(0, 2);
  const rightItems = navItems.slice(2);
  const items = position === 'left' ? leftItems : rightItems;

  const handleClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside className={`sidebar sidebar--${position}`}>
      {items.map((item) => (
        <FolderIcon
          key={item.id}
          label={item.label}
          onClick={() => handleClick(item.id)}
        />
      ))}
    </aside>
  );
}

export default Sidebar;
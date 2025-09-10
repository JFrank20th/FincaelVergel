import dashboard from './dashboard';
import pages from './pages';
import utilities from './utilities';
import other from './other';
import ventas from './ventas';
import inventario from './inventario';
import administracion from './administracion';
import reportes from './reportes';
import contabilidad from './contabilidad';

// ==============================|| MENU ITEMS ||============================== //

const menuItems = {
  items: [dashboard, ventas, inventario, contabilidad, administracion, reportes]
};

export default menuItems;

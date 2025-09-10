// assets
import { IconReport } from '@tabler/icons-react';

// constant
const icons = { IconReport };

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const reportes = {
  id: 'reportes',
  // title: 'Dashboard',
  type: 'group',
  children: [
    {
      id: 'default',
      title: 'Reportes',
      type: 'item',
      url: '/reportes/default',
      icon: icons.IconReport,
      breadcrumbs: false
    }
  ]
};

export default reportes;

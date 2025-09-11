// assets
import { IconAbacus, IconCoins, IconCreativeCommonsNc, IconDeviceMobileDollar, IconScale } from '@tabler/icons-react';

// constant
const icons = {
  IconAbacus,
  IconCoins,
  IconCreativeCommonsNc,
  IconDeviceMobileDollar,
  IconScale
};

// ==============================|| INVENTARIO MENU ITEMS ||============================== //

const contabilidad = {
  id: 'contabilidad',
  // title: 'Ventas',
  icon: icons.IconAbacus,
  type: 'group',
  children: [
    {
      id: 'contabilidad',
      title: 'Contabilidad',
      type: 'collapse',
      icon: icons.IconAbacus,
      children: [
        {
          id: 'costos',
          title: 'Costos',
          type: 'item',
          icon: icons.IconCoins,
          url: '/contabilidad/costos',
          // target: true
        },
        {
          id: 'gastos',
          title: 'Gastos',
          type: 'item',
          icon: icons.IconCreativeCommonsNc,
          url: '/contabilidad/gastos',
          // target: true
        },
        {
          id: 'pasivos',
          title: 'Pasivos',
          type: 'item',
          icon: icons.IconDeviceMobileDollar,
          url: '/contabilidad/pasivos',
          // target: true
        },
        {
          id: 'balance',
          title: 'Balance',
          type: 'item',
          icon: icons.IconScale,
          url: '/contabilidad/balance',
          // target: true
        }
      ]
    }
  ]
};

export default contabilidad;

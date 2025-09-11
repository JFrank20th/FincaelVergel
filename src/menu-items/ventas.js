// assets
import { IconUserDollar, IconHistory, IconChecks, IconCoffee, IconKey, IconDeviceMobileDollar,IconBuildingStore } from '@tabler/icons-react';

// constant
const icons = {
  IconKey,
  IconCoffee,
  IconChecks,
  IconHistory,
  IconUserDollar,
  IconDeviceMobileDollar,
  IconBuildingStore
};

// ==============================|| VENTAS MENU ITEMS ||============================== //

const ventas = {
  id: 'ventas',
  // title: 'Ventas',
  icon: icons.IconBuildingStore,
  type: 'group',
  children: [
    {
      id: 'ventas',
      title: 'Ventas',
      type: 'collapse',
      icon: icons.IconBuildingStore,
      children: [
        {
          id: 'Vender',
          title: 'Vender',
          type: 'item',
          icon: icons.IconChecks,
          url: '/ventas/Vender',
          // target: true
        },
        {
          id: 'clientes',
          title: '  Clientes',
          type: 'item',
          icon: icons.IconUserDollar,
          url: '/ventas/clientes',
          // target: true
        }
      ]
    }
  ]
};

export default ventas;

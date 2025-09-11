// assets
import { IconStack3, IconCategory, IconBowlChopsticks, IconStackPush, IconPlant, IconPackages, IconCoffee} from '@tabler/icons-react';

// constant
const icons = {
  IconStack3,
  IconCategory,
  IconBowlChopsticks,
  IconStackPush,
  IconPlant,
  IconPackages,
  IconCoffee
};

// ==============================|| INVENTARIO MENU ITEMS ||============================== //

const inventario = {
  id: 'inventario',
  // title: 'Ventas',
  icon: icons.IconStack3,
  type: 'group',
  children: [
    {
      id: 'inventario',
      title: 'Inventario',
      type: 'collapse',
      icon: icons.IconStack3,
      children: [
        {
          id: 'productos',
          title: 'Productos',
          type: 'item',
          icon: icons.IconCoffee,
          url: '/inventario/productos',
          // target: true
        },
        {
          id: 'insumos',
          title: 'Insumos',
          type: 'item',
          icon: icons.IconPackages,
          url: '/inventario/insumos',
          // target: true
        },
        {
          id: 'cultivos',
          title: 'Cultivos',
          type: 'item',
          icon: icons.IconPlant,
          url: '/inventario/cultivos',
          // target: true
        },
        {
          id: 'catergorias',
          title: 'Categorias',
          type: 'item',
          icon: icons.IconCategory,
          url: '/inventario/Categorias',
          // target: true
        }
      ]
    }
  ]
};

export default inventario;

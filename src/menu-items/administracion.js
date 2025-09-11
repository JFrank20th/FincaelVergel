// assets
import { IconUserCog, IconUsers, IconReplaceUser} from '@tabler/icons-react';

// constant
const icons = {
  IconUserCog,
  IconUsers,
  IconReplaceUser
};

// ==============================|| EXTRA PAGES MENU ITEMS ||============================== //

const administracion = {
  id: 'administracion',
  // title: 'Ventas',
  icon: icons.IconUserCog,
  type: 'group',
  children: [
    {
      id: 'administracion',
      title: 'Administración',
      type: 'collapse',
      icon: icons.IconUserCog,
      children: [
        {
          id: 'usuarios',
          title: 'Usuarios',
          type: 'item',
          icon: icons.IconUsers,
          url: '/administracion/usuarios',
          // target: true
        },
        {
          id: 'roles',
          title: 'Roles',
          type: 'item',
          icon: icons.IconReplaceUser,
          url: '/administracion/roles',
          // target: true
        }
      ]
    }
  ]
};

export default administracion;

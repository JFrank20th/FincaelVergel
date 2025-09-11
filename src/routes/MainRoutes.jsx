import { lazy } from 'react';

// project imports
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';

// ==============================|| LAZY IMPORTS ||============================== //

// Dashboard
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/Default')));

// Ventas
const VentasVender = Loadable(lazy(() => import('views/ventas/Vender.jsx')));
const VentasClientes = Loadable(lazy(() => import('views/ventas/Clientes.jsx')));

// Inventario
const InventarioProductos = Loadable(lazy(() => import('views/inventario/Productos.jsx')));
const InventarioInsumos = Loadable(lazy(() => import('views/inventario/Insumos.jsx')));
const InventarioCultivos = Loadable(lazy(() => import('views/inventario/Cultivos.jsx')));
const InventarioCategorias = Loadable(lazy(() => import('views/inventario/Categorias.jsx')));

// Contabilidad
const ContabilidadCostos = Loadable(lazy(() => import('views/contabilidad/Costos.jsx')));
const ContabilidadGastos = Loadable(lazy(() => import('views/contabilidad/Gastos.jsx')));
const ContabilidadPasivos = Loadable(lazy(() => import('views/contabilidad/Pasivos.jsx')));
const ContabilidadBalance = Loadable(lazy(() => import('views/contabilidad/Balance.jsx')));

// Administración
const AdministracionUsuarios = Loadable(lazy(() => import('views/administracion/Usuarios.jsx')));
const AdministracionRoles = Loadable(lazy(() => import('views/administracion/Roles.jsx')));

// Reportes
const ReportesDefault = Loadable(lazy(() => import('views/reportes')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        { path: 'default', element: <DashboardDefault /> }
      ]
    },
    // --- Ventas ---
    {
      path: 'ventas',
      children: [
        { path: 'clientes', element: <VentasClientes /> },
        { path: 'vender', element: <VentasVender /> }
      ]
    },
    // --- Inventario ---
    {
      path: 'inventario',
      children: [
        { path: 'categorias', element: <InventarioCategorias /> },
        { path: 'cultivos', element: <InventarioCultivos /> },
        { path: 'insumos', element: <InventarioInsumos /> },
        { path: 'productos', element: <InventarioProductos /> }
      ]
    },
    // --- Contabilidad ---
    {
      path: 'contabilidad',
      children: [
        { path: 'balance', element: <ContabilidadBalance /> },
        { path: 'costos', element: <ContabilidadCostos /> },
        { path: 'gastos', element: <ContabilidadGastos /> },
        { path: 'pasivos', element: <ContabilidadPasivos /> }
      ]
    },
    // --- Administración ---
    {
      path: 'administracion',
      children: [
        { path: 'usuarios', element: <AdministracionUsuarios /> },
        { path: 'roles', element: <AdministracionRoles /> }
      ]
    },
    // --- Reportes ---
    {
      path: 'reportes',
      children: [
        { path: 'default', element: <ReportesDefault /> }
      ]
    },
   
  ]
};

export default MainRoutes;



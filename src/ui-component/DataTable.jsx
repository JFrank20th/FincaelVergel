// DataTable.jsx
import PropTypes from "prop-types";
import MUIDataTable from "mui-datatables";
import { Button, Stack } from "@mui/material";

export default function DataTable({ title, data, columns, onEdit, onToggleStatus, onAdd, responsive = "vertical" }) {
  // Agregar columna de acciones al final
  const columnsWithActions = [
    ...columns,
    {
      name: "Acciones",
      options: {
        filter: false,
        sort: false,
        customBodyRenderLite: (dataIndex) => {
          const item = data[dataIndex];
          return (
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                size="small"
                color="primary"
                onClick={() => onEdit(dataIndex)}
              >
                Editar
              </Button>
              <Button
                variant={item[3] === "Activo" ? "contained" : "outlined"}
                size="small"
                color="secondary"
                onClick={() => onToggleStatus(dataIndex)}
              >
                {item[3] === "Activo" ? "Inactivar" : "Activar"}
              </Button>
            </Stack>
          );
        },
      },
    },
  ];

  const options = {
    filter: true,
    responsive,
    selectableRows: "none",
    setTableProps: () => ({
      style: { border: "none", boxShadow: "none" }, // sin relieve
    }),
    setCellProps: () => ({
      style: { borderBottom: "none" },
    }),
    customToolbar: () => (
      <Button variant="contained" color="success" onClick={onAdd}>
        Agregar
      </Button>
    ),
  };

  return (
    <MUIDataTable
      title={title}
      data={data}
      columns={columnsWithActions}
      options={options}
    />
  );
}

DataTable.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
  onEdit: PropTypes.func,
  onToggleStatus: PropTypes.func,
  onAdd: PropTypes.func,
  responsive: PropTypes.oneOf(["vertical", "standard", "simple"]),
};

// CategoriaPage.jsx
import Typography from "@mui/material/Typography";
import MainCard from "ui-component/cards/MainCard";
import DataTable from "ui-component/DataTable";
import { useState } from "react";

export default function CategoriaPage() {
  const [data, setData] = useState([
    [1, "Café", "Café tipo exportación", "Activo"],
    [2, "Abono", "Abono orgánico", "Inactivo"],
    [3, "Maíz", "Maíz amarillo", "Activo"],
  ]);

  const columns = ["ID", "Nombre", "Descripción", "Estado"];

  const handleEdit = (index) => {
    const item = data[index];
    alert(`Editar: ${item[1]}`); // Aquí podrías abrir un modal de edición
  };

  const handleToggleStatus = (index) => {
    setData((prev) => {
      const newData = [...prev];
      newData[index][3] = newData[index][3] === "Activo" ? "Inactivo" : "Activo";
      return newData;
    });
  };

  const handleAdd = () => {
    const newItem = [data.length + 1, "Nuevo Producto", "Descripción", "Activo"];
    setData((prev) => [...prev, newItem]);
  };

  return (
    <MainCard title="Categorías">
      <Typography variant="body2" sx={{ mb: 2 }}>
        Listado de categorías disponibles en el sistema:
      </Typography>

      <DataTable
        title="Listado de Categorías"
        data={data}
        columns={columns}
        onEdit={handleEdit}
        onToggleStatus={handleToggleStatus}
        onAdd={handleAdd}
      />
    </MainCard>
  );
}

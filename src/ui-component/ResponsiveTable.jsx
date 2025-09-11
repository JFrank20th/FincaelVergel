import { DataGrid } from "@mui/x-data-grid";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import PropTypes from "prop-types";

export default function DataTable({ rows, columns, pageSize = 5, title }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Mostrar menos columnas en pantallas pequeñas
  const visibleColumns = isMobile ? columns.slice(0, 2) : columns;

  return (
    <Box sx={{ width: "100%" }}>
      {title && (
        <h3 style={{ marginBottom: "10px", fontWeight: "bold" }}>{title}</h3>
      )}
      <DataGrid
        rows={rows}
        columns={visibleColumns}
        pageSize={pageSize}
        rowsPerPageOptions={[5, 10, 20]}
        autoHeight
      />
    </Box>
  );
}

DataTable.propTypes = {
  rows: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
  pageSize: PropTypes.number,
  title: PropTypes.string,
};

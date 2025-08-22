import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

function Header() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Мій сайт
        </Typography>
        <Button color="inherit" component={Link} to="/">
          Home
        </Button>
        <Button color="inherit" component={Link} to="/todo">
          ToDo
        </Button>
        <Button color="inherit" component={Link} to="/swapi">
          SWAPI
        </Button>
      </Toolbar>
    </AppBar>
  );
}
export default Header;

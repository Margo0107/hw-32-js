import Header from "./Header";
import Footer from "./Footer";
import { Container } from "@mui/material";

function Layout({ children }) {
  return (
    <>
      <Header />
      <Container sx={{ mt: 4, minHeight: "80vh" }}>{children}</Container>
      <Footer />
    </>
  );
}
export default Layout;

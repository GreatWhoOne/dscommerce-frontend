import { Outlet } from "react-router-dom";
import HeaderClient from "./../../components/HeaderClient/index";

export default function ClientHome() {
  return (
    <>
      <HeaderClient />
      <Outlet />
    </>
  );
}

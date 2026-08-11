import type { ReactNode } from "react";
import "./MainLayout.css";
interface MainLayoutProps {
  children: ReactNode;
}
const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="main-layout">
      <div className="mobile-container">{children}</div>
    </div>
  );
};
export default MainLayout;

import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";
import { FaHome } from "react-icons/fa";
import { BsChatRightDotsFill } from "react-icons/bs";
import { IoDocuments } from "react-icons/io5";
import { useNavigate } from "react-router-dom";


export default function Sidebar({ collapsed, toggle }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <button className="toggle-btn" onClick={toggle}>
        {collapsed ? <IoMdArrowDropright /> : <IoMdArrowDropleft />}
      </button>

      <div className="navigation"></div>

      {!collapsed && (
        <>
          <div className="side-menu-btn" onClick={() => navigate("/")}>
            <FaHome /> Home
          </div>

          <div className="side-menu-btn" onClick={() => navigate("/")}>
            <BsChatRightDotsFill /> New Chat
          </div>

          <div className="side-menu-btn" onClick={() => navigate("/documents")}>
            <IoDocuments /> Documents
          </div>


          <div className="sidebar-footer">
            <div className="side-menu-btn logout-btn" onClick={logout}>Logout</div>
            <span>Sarthak Sharma</span>
          </div>
        </>
      )}
    </aside>
  );
}
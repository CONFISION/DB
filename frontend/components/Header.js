import React from 'react';

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <a className="navbar-brand" href="/">健身会员管理系统</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link" href="/">首页</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/members">会员管理</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/courses">课程管理</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/bookings">预约管理</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
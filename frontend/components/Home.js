import React from 'react';

const Home = () => {
  return (
    <div>
      <div className="jumbotron bg-light p-5 rounded">
        <h1 className="display-4">欢迎使用健身会员管理系统</h1>
        <p className="lead">这是一个专为健身房设计的会员、课程和预约管理系统。</p>
        <hr className="my-4" />
        <p>通过本系统，您可以轻松管理会员信息、课程安排和预约记录。</p>
        <div className="row">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">会员管理</h5>
                <p className="card-text">查看和管理所有会员信息，包括会员类型、到期时间等。</p>
                <a href="/members" className="btn btn-primary">进入管理</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">课程管理</h5>
                <p className="card-text">创建和管理课程，安排教练时间，设置课程容量。</p>
                <a href="/courses" className="btn btn-primary">进入管理</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">预约管理</h5>
                <p className="card-text">处理会员预约，跟踪签到情况，管理预约状态。</p>
                <a href="/bookings" className="btn btn-primary">进入管理</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
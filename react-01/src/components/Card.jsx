import React from "react";

const card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img src={props.logo} />
        <button>Save</button>
      </div>
      <div className="mid-top">
        <h4>{props.name}</h4> <span>{props.daysAgo} days ago</span>
      </div>
      <div className="mid-bottom">
        <h4>{props.vacancy}</h4>
        <div>
        <span>{props.tag1}</span>
        <span>{props.tag2}</span>
        </div>
      </div>
      <hr/>
      <div className="bottom">
        <div>
            <h2>${Math.floor(props.pph)}/hr</h2>
            <span>{props.venue}</span>
        </div>
        <button>Apply now</button>
      </div>
    </div>
  );
};

export default card;

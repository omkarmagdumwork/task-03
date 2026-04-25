import React, { Component } from "react";
import { Link } from "react-router-dom";

class CourseCard extends Component {
  render() {
    const { id, name, duration } = this.props.course;

    return (
      <div>
        <h3>{name}</h3>
        <p>{duration}</p>

        <Link to={`/course/${id}`}>
          <button>View Details</button>
        </Link>
      </div>
    );
  }
}

export default CourseCard;
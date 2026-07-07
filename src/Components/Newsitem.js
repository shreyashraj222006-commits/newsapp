import React, { Component } from 'react'

export class Newsitem extends Component {
  render() {
   let {title , description , image , Url , date} = this.props;
    return (
      <div className="my-3">
      <div className="card" style={{width: "18rem"}}>
  <img
  src={image || "https://via.placeholder.com/300x180?text=No+Image"}
  className="card-img-top"
  alt={title}
/>
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{description}</p>
    <p className="card-text"><small className="text-muted">On {date}</small></p>
    <a href={Url} className="btn btn-primary btn-sm">Read More...</a>
  </div>
</div>
      </div>
    )
  }
}
export default Newsitem

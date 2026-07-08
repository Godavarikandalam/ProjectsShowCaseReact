import './index.css'

const CourseItem = props => {
  const {details} = props
  const {name, imageUrl} = details

  return (
    <li className="item-container">
      <img src={imageUrl} alt={name} className="item-image" />
      <p className="item-name">{name}</p>
    </li>
  )
}

export default CourseItem

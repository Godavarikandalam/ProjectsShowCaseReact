import {Component} from 'react'

import Loader from 'react-loader-spinner'
import './App.css'
import CourseItem from './components/CourseItem'
// This is the list (static data) used in the application. You can move it to any component if needed.

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

const apiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

// Replace your code here
class App extends Component {
  state = {
    activeOption: categoriesList[0].id,
    responseStatus: apiStatus.initial,
    coursesData: [],
  }

  componentDidMount() {
    this.getCoursesData()
  }

  onChangeOption = event => {
    this.setState({activeOption: event.target.value}, this.getCoursesData)
  }

  retryBtn = () => {
    this.getCoursesData()
  }

  getCoursesData = async () => {
    this.setState({responseStatus: apiStatus.loading})
    const {activeOption} = this.state
    const response = await fetch(
      `https://apis.ccbp.in/ps/projects?category=${activeOption}`,
    )
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = {
        projects: data.projects.map(each => ({
          id: each.id,
          imageUrl: each.image_url,
          name: each.name,
        })),
        total: data.total,
      }
      console.log(updatedData)
      this.setState({
        responseStatus: apiStatus.success,
        coursesData: updatedData,
      })
    } else {
      this.setState({responseStatus: apiStatus.failure})
    }
  }

  renderFailure = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
        alt="failure view"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button className="failure-btn" onClick={this.retryBtn}>
        Retry
      </button>
    </div>
  )

  renderLoading = () => (
    <div data-testid="loader" className="loading-container">
      <Loader type="three-dots" color="#00BFFF" height={50} width={50} />
    </div>
  )

  renderSuccess = () => {
    const {coursesData} = this.state
    return (
      <ul className="success-container">
        {coursesData.projects.map(each => (
          <CourseItem details={each} key={each.id} />
        ))}
      </ul>
    )
  }

  render() {
    const {responseStatus, activeOption} = this.state
    return (
      <div className="app-container">
        <nav className="nav-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/projects-showcase/website-logo-img.png"
            alt="website logo"
            className="website-logo"
          />
        </nav>
        <div className="main-container">
          <select
            value={activeOption}
            className="select-container"
            onChange={this.onChangeOption}
          >
            {categoriesList.map(eachItem => (
              <option key={eachItem.id} value={eachItem.id}>
                {eachItem.displayText}
              </option>
            ))}
          </select>
          {(() => {
            switch (responseStatus) {
              case apiStatus.success:
                return this.renderSuccess()
              case apiStatus.loading:
                return this.renderLoading()
              case apiStatus.failure:
                return this.renderFailure()
              default:
                return null
            }
          })()}
        </div>
      </div>
    )
  }
}

export default App

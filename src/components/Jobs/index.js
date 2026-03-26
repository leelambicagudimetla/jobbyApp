import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'
// import {Link} from 'react-router-dom'

import Header from '../Header'
import JobCard from '../JobCard'
import FiltersGroup from '../FiltersGroup'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiStatusApi = {
  initial: 'INITIAL',
  inprogress: 'INPROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Jobs extends Component {
  state = {
    apiStatus: apiStatusApi.initial,
    jobList: [],
    searchInput: '',
    employmentType: [],
    salary: '',
  }

  componentDidMount() {
    this.getJobs()
  }

  onSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  employmentMethod = typeId => {
    const {employmentType} = this.state
    let updatedList = employmentType
    if (employmentType.includes(typeId)) {
      updatedList = employmentType.filter(eachType => eachType !== typeId)
    } else {
      updatedList = [...updatedList, typeId]
    }

    this.setState({employmentType: updatedList}, this.getJobs)
  }

  salaryRange = value => {
    this.setState({salary: value}, this.getJobs)
  }

  getJobs = async () => {
    this.setState({
      apiStatus: apiStatusApi.inprogress,
    })
    const {searchInput, employmentType, salary} = this.state

    const jwtToken = Cookies.get('jwt_token')
    const employTypes = employmentType.join(',')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const url = `https://apis.ccbp.in/jobs?employment_type=${employTypes}&minimum_package=${salary}&search=${searchInput}`
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const {jobs} = data
      const updatedJobsData = jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        apiStatus: apiStatusApi.success,
        jobList: updatedJobsData,
      })
    } else {
      this.setState({
        apiStatus: apiStatusApi.failure,
      })
    }
  }

  renderSuccessJobs = () => {
    const {jobList} = this.state
    const jobLength = jobList.length > 0
    return jobLength ? (
      <div>
        <ul>
          {jobList.map(eachJob => (
            <JobCard key={eachJob.title} job={eachJob} />
          ))}
        </ul>
      </div>
    ) : (
      <div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
        />
        <h1>No Jobs Found</h1>
        <p>We could not find any jobs. Try other filters.</p>
      </div>
    )
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  failureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for.</p>

      <button type="button" onClick={() => this.getJobs()}>
        Retry
      </button>
    </div>
  )

  onEnterSearchInput = event => {
    if (event.key === 'Enter') {
      this.getJobs()
    }
  }

  renderJobDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusApi.success:
        return this.renderSuccessJobs()
      case apiStatusApi.inprogress:
        return this.renderLoading()
      case apiStatusApi.failure:
        return this.failureView()
      default:
        return null
    }
  }

  render() {
    const {salary} = this.state
    return (
      <>
        <Header />
        <div>
          <div>
            <FiltersGroup
              employmentTypesList={employmentTypesList}
              salaryRangesList={salaryRangesList}
              employmentMethod={this.employmentMethod}
              salaryRange={this.salaryRange}
              salaryId={salary}
            />
            <div>
              <div>
                <input
                  type="search"
                  //   value={searchInput}
                  onChange={this.onSearchInput}
                  onKeyDown={this.onEnterSearchInput}
                />

                <button
                  type="button"
                  onClick={() => this.getJobs()}
                  data-testid="searchButton"
                >
                  <BsSearch className="search-icon" />
                </button>
              </div>
              {this.renderJobDetails()}
            </div>
          </div>
        </div>
      </>
    )
  }
}
export default Jobs

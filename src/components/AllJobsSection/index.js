import {Component} from 'react'
import Cookies from 'js-cookie'

import FiltersGroup from '../FiltersGroup'
import JobCard from '../JobCard'

// These are the lists used in the application. You can move them to any component needed.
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

const apiUrl = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inprogress: 'INPROGRESS',
  failure: 'FAILURE',
}

class AllJobsSection extends Component {
  state = {
    salaryRangeId: '',
    apiStatus: apiUrl.initial,
    jobsList: [],
    employmentTypeId: '',
  }

  componentDidMount() {
    this.getJobDetails()
  }

  formattedData = eachItem => ({
    companyLogoUrl: eachItem.company_logo_url,
    employmentType: eachItem.employment_type,
    id: eachItem.id,
    jobDescription: eachItem.job_description,
    location: eachItem.location,
    packagePerAnnum: eachItem.package_per_annum,
    rating: eachItem.rating,
    title: eachItem.title,
  })

  getJobDetails = async () => {
    this.setState({apiStatus: apiUrl.inprogress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/jobs'
    const option = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, option)
    if (response.ok) {
      const fetchedData = await response.json()
      const jobsData = fetchedData.jobs
      const updatedData = jobsData.map(eachItem => this.formattedData(eachItem))

      this.setState({jobsList: updatedData, apiStatus: apiUrl.success})
    } else {
      this.setState({apiStatus: apiUrl.failure})
    }
  }

  renderProductsListView = () => {
    const {jobsList} = this.state
    const shouldShowProductsList = jobsList.length > 0

    return shouldShowProductsList ? (
      <>
        <ul className="products-list">
          {jobsList.map(product => (
            <JobCard jobData={product} key={product.id} />
          ))}
        </ul>
      </>
    ) : null
  }

  renderAllProducts = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatus.success:
        return this.renderProductsListView()
      case apiStatus.failure:
        return this.renderFailureView()
      case apiStatus.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {salaryRangeId, employmentTypeId} = this.state
    return (
      <div>
        <FiltersGroup
          employmentTypesList={employmentTypesList}
          salaryRangesList={salaryRangesList}
          salaryRangeId={salaryRangeId}
          employmentTypeId={employmentTypeId}
        />
        <div>{this.renderAllProducts()}</div>
      </div>
    )
  }
}
export default AllJobsSection

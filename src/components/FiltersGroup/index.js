import UserProfile from '../UserProfile'

const FiltersGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    salaryRange,
    employmentMethod,
    salaryId,
  } = props

  //   const onType = event => {
  //     employmentMethod(event.employmentTypeId)
  //   }

  //   const onSalary = event => {
  //     salaryRange(event.salaryRangeId)
  //   }
  return (
    <div>
      <UserProfile />
      <hr />
      <h1>Type of Employment</h1>
      <ul>
        {employmentTypesList.map(type => (
          <li key={type.employmentTypeId}>
            <input
              type="checkbox"
              id={type.employmentTypeId}
              onChange={() => employmentMethod(type.employmentTypeId)}
            />
            <label htmlFor={type.employmentTypeId}>{type.label}</label>
          </li>
        ))}
        {/* </ul> */}
        <hr />
        <h1>Salary Range</h1>
        {/* <ul> */}
        {salaryRangesList.map(type => (
          <li key={type.salaryRangeId}>
            <input
              type="radio"
              id={type.salaryRangeId}
              onChange={() => salaryRange(type.salaryRangeId)}
              checked={type.salaryRangeId === salaryId}
            />
            <label htmlFor={type.salaryRangeId}>{type.label}</label>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default FiltersGroup

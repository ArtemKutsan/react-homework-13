// src/components/Filter/index.jsx
// import styles from './Filter.module.css';
import { connect } from 'react-redux';
import { setFilterAction } from '../../redux/actions';

function Filter({ filter, setFilter }) {
  return (
    <input
      type="text"
      placeholder="Фильтр по имени"
      value={filter}
      onChange={(event) => setFilter(event.target.value)}
    />
  );
}

const mapStateToProps = (state) => ({
  filter: state.filter,
});

const mapDispatchToProps = (dispatch) => {
  return {
    setFilter: (value) => dispatch(setFilterAction(value)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Filter);

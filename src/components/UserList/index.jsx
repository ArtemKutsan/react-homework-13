// src/components/UserList/index.jsx
// import styles from './UserList.module.css';
import { connect } from 'react-redux';
import UserItem from '../UserItem';

function UserList({ users, filter }) {
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <ol>
      {filteredUsers.map((user) => (
        <li key={user.id}>
          <UserItem user={user} />
        </li>
      ))}
    </ol>
  );
}

const mapStateToProps = (state) => ({
  users: state.users,
  filter: state.filter,
});

export default connect(mapStateToProps)(UserList);

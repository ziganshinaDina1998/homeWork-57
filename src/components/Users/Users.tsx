import UserItem from "./UserItem.tsx";
import type {User} from "../../interfaces.ts";

interface Props {
    users: User[];
}

const Users = ({users}: Props) => {
    return (
        <div>
            <h3 className="mb-3">Users</h3>
            {users.map((user) => (
                <UserItem
                    key={user.email}
                    user={user}
                />
            ))}
        </div>
    );
};

export default Users;
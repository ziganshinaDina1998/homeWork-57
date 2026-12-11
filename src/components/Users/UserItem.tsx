import type {User} from "../../interfaces.ts";

interface Props {
    user: User;
}

const UserItem = ({user}: Props) => {
    return (
        <div className="card mb-2">
            <div className="card-body">
                <h5 className="card-title">{user.name}</h5>
                <p className="card-text mb-1">Email: {user.email}</p>
                <p className="card-text mb-1">Status: {user.active ? 'Active' : 'Inactive'}</p>
                <p className="card-text mb-0">Role: {user.role}</p>
            </div>
        </div>
    );
};

export default UserItem;
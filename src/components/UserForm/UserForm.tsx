import {type ChangeEvent, type SubmitEvent, useState} from "react";
import type {User} from "../../interfaces.ts";

interface Props {
    onSubmit: (user: User) => void;
    users: User[];
}

const UserForm = ({onSubmit, users}: Props) => {

    const [user, setUser] = useState<User>({
        name: '',
        email: '',
        active: false,
        role: 'user',
    });

    const [error, setError] = useState('');

    const changeUser = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setUser(prev => ({...prev, [e.target.name]: e.target.value}));
        if (error) {
            setError('');
        }
    };

    const changeActive = (e: ChangeEvent<HTMLInputElement>) => {
        setUser(prev => ({...prev, active: e.target.checked}));
    };

    const onFormSubmit = (e: SubmitEvent) => {
        e.preventDefault();

        const trimmedName = user.name.trim();
        const trimmedEmail = user.email.trim();

        if (!trimmedName || !trimmedEmail) {
            setError('Fill name and email fields!');
            return;
        }

        const existingUser = users.find(user => user.email.trim().toLowerCase() === trimmedEmail.toLowerCase());

        if (existingUser) {
            setError('User with this email already exists!');
            return;
        }

        const newUser: User = {
            ...user,
            name: trimmedName,
            email: trimmedEmail,
        };

        onSubmit(newUser);
        setError('');
        setUser({
            name: '',
            email: '',
            active: false,
            role: 'user',
        });
    };

    return (
        <form onSubmit={onFormSubmit}>
            <h3 className="mb-3">Add new User</h3>

            <div className="mb-3">
                <label htmlFor="username">User Name</label>
                <input
                    type="text"
                    name="name"
                    id="username"
                    className="form-control"
                    placeholder="User Name"
                    value={user.name}
                    onChange={changeUser}
                />
            </div>

            <div className="mb-3">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    className="form-control"
                    placeholder="Email"
                    value={user.email}
                    onChange={changeUser}
                />
            </div>

            <div className="form-check mb-3">
                <input
                    type="checkbox"
                    name="active"
                    id="active"
                    className="form-check-input"
                    checked={user.active}
                    onChange={changeActive}
                />
                <label htmlFor="active">Active</label>
            </div>

            <div className="mb-3">
                <label htmlFor="role">Role</label>
                <select
                    name="role"
                    id="role"
                    className="form-select"
                    value={user.role}
                    onChange={changeUser}>
                    <option value="user">User</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                </select>
            </div>

            <button className="btn btn-primary" type="submit">Add User</button>

            <div className="text-danger small mt-2">
                {error}
            </div>
        </form>
    );
};

export default UserForm;
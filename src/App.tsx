import Toolbar from "./components/Toolbar/Toolbar.tsx";
import UserForm from "./components/UserForm/UserForm.tsx";
import Users from "./components/Users/Users.tsx";
import {useState} from "react";
import type {User} from "./interfaces.ts";

const App = () => {

    const [users, setUsers] = useState<User[]>([]);

    const addUser = (newUser: User) => {
        setUsers(prev => ([...prev, newUser]));
    };

    return (
        <>
            <header>
                <Toolbar/>
            </header>
            <main className="container">
                <div className="row mt-3">
                    <div className="col-6">
                        <UserForm
                            onSubmit={addUser}
                            users={users}
                        />
                    </div>
                    <div className="col-6">
                        <Users
                            users={users}
                        />
                    </div>
                </div>
            </main>
        </>
    );
};

export default App;

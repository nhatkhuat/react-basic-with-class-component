import React from "react";
import axios from "axios";
import { withRouter } from "../../utils/withRouter";

class ListUser extends React.Component {
    state = {
        listUsers: []
    }

    async componentDidMount() {
        // axios.get("https://jsonplaceholder.typicode.com/posts")
        //     .then(res => console.log(res.data))
        //     .catch(err => console.log(err));
        let res = await axios.get("https://jsonplaceholder.typicode.com/users");
        this.setState({
            listUsers: res && res.data ? res.data : []
        })
    }

    render() {
        let { listUsers } = this.state;
        return (
            <div className="list-user-container">
                <div className="title">
                    Fetch data from API
                </div>
                <div className="list-user-content">
                    {listUsers && listUsers.length > 0 &&
                        this.state.listUsers.map((item, index) => {
                            return (
                                <div className="user-item" key={item.id}
                                    onClick={() => this.props.navigate(`/user/${item.id}`)}
                                >
                                    {index + 1} - {item.name} - {item.email}
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        )
    }
}

export default withRouter(ListUser);
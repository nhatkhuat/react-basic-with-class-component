import React from 'react';
import axios from 'axios';
import { withRouter } from '../../utils/withRouter';

class DetailUser extends React.Component {
    state = {
        user: {}
    }
    async componentDidMount() {
        let userId = this.props.params.id;
        let res = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
        this.setState({
            user: res && res.data ? res.data : {}
        })
        console.log('>>> check user detail: ', res)
    }
    render() {
        let { user } = this.state;
        return (
            <div className="detail-user-container">
                <div className="title">
                    User's detail information
                </div>
                <div className="user-content">
                    {user &&
                        <>
                            <div>Id: {user.id}</div>
                            <div>Name: {user.name}</div>
                            <div>Email: {user.email}</div>
                            <div>Phone: {user.phone}</div>
                            <div>Website: {user.website}</div>
                            <div>City: {user.address && user.address.city ? user.address.city : ''}</div>
                            <div>Company: {user.company && user.company.name ? user.company.name : ''}</div>
                            <div>
                                <button type="button"
                                    onClick={() => this.props.navigate("/user")}>Back to list</button>
                            </div>
                        </>
                    }
                </div>
            </div>
        )
    }
}

export default withRouter(DetailUser);
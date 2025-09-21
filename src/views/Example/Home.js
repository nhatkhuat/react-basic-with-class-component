import React from "react";
import { withRouter } from "../../utils/withRouter";
import Color from "../HOC/Color";
import logo from "../../assets/images/image.png";
import { connect } from "react-redux";


class Home extends React.Component {

    componentDidMount() {
        // setTimeout(() => {
        // this.props.router.navigate('/todo')
        // }, 3000)
    }

    handleDeleteUser = (user) => {
        console.log('>>> check user: ', user)
        this.props.deleteUserRedux(user)
    }
    handleCreateUser = () => {
        this.props.addUserRedux()
    }
    render() {
        // console.log('>>> check props home: ', this.props)
        console.log('>>> check props home: ', this.props.dataRedux)
        let listUsers = this.props.dataRedux;

        return (
            <>
                <div>
                    <h1>Welcome to Home Page</h1>
                </div>
                <div>
                    <img src={logo} alt="logo" style={{ width: "100px", height: "100px", borderRadius: "8px" }} />
                </div>
                <div>
                    {
                        listUsers && listUsers.length > 0 &&
                        listUsers.map((item, index) => {
                            return (
                                <div key={item.id}>
                                    {index + 1} - {item.name} &nbsp;
                                    <span onClick={() => this.handleDeleteUser(item)}>x</span> &nbsp;
                                </div>
                            )
                        })
                    }
                    <button onClick={() => this.handleCreateUser()}>Add new</button>

                </div>
            </>

        )
    }
}

const mapStateToProps = (state) => {
    return {
        dataRedux: state.users
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        deleteUserRedux: (userDelete) => dispatch({ type: 'DELETE_USER', payload: userDelete }),
        addUserRedux: () => dispatch({ type: 'CREATE_USER' })
    }
}

// export default withRouter(Home);
export default connect(mapStateToProps, mapDispatchToProps)(Color(Home));
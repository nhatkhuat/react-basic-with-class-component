import React from 'react';
import './Demo.scss'

class ChildComponent extends React.Component {

    state = {
        showJobs: false
    }

    handleShow = () => {
        this.setState({
            showJobs: !this.state.showJobs
        })
    }

    handleOnClickDelete = (job) => {
        console.log('delete', job);
        this.props.deleteAJob(job);
    }


    render() {
        console.log('re-render', this.props)
        let { arrJobs } = this.props;
        let { showJobs } = this.state;
        // let arrJobs = this.props.arrJobs;
        // let showJobs = this.state.showJobs;
        return (
            <>
                {showJobs === false ?
                    <div>
                        <button style={{ color: 'red' }}
                            onClick={() => this.handleShow()}>Show</button>
                    </div>
                    :
                    <>
                        <div className='job-list'>
                            {
                                arrJobs.map((item, index) => {
                                    return (
                                        <React.Fragment key={item.id}>
                                            <div key={item.id}>
                                                {item.title} - {item.salary} &nbsp;
                                                <span onClick={() => { this.handleOnClickDelete(item) }}>x</span>
                                            </div>
                                        </React.Fragment>
                                    )
                                })
                            }
                        </div>
                        <div><button onClick={() => this.handleShow()}>Hide</button></div>
                    </>
                }
            </>
        )
    }
}


export default ChildComponent;

// const ChildComponent = (props) => {

//     let { name, age, arrJobs } = props;
//     return (
//         <>
//             <div><button>Show</button></div>

//             <div className='job-list'>
//                 {
//                     arrJobs.map((item, index) => {
//                         return (
//                             <div key={item.id}>
//                                 {item.title} - {item.salary}
//                             </div>
//                         )
//                     })
//                 }
//             </div>
//             <div><button>Hide</button></div>
//         </>
//     )
// }
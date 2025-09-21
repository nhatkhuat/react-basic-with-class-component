import React from 'react';
import ChildComponent from './ChildComponent';
import AddComponent from './AddComponent';
class MyComponent extends React.Component {

    state = {
        arrJobs: [
            { id: 'abc1', title: 'developer', salary: '500' },
            { id: 'abc2', title: 'manager', salary: '600' },
            { id: 'abc3', title: 'tester', salary: '700' }
        ]
    }

    addNewJob = (job) => {
        // let currentJobs = this.state.arrJobs;
        // currentJobs.push(job);
        this.setState({
            arrJobs: [...this.state.arrJobs, job]
            // arrJobs: currentJobs
        })
    }
    deleteAJob = (job) => {
        let currentJobs = this.state.arrJobs;
        currentJobs = currentJobs.filter(item => item.id !== job.id);
        this.setState({
            arrJobs: currentJobs
        })
    }

    componentDidUpdate(prevProps, prevState) {
        console.log('>>> run componentDidUpdate: ', 'prevState: ', prevState, 'current state: ', this.state)
    }

    componentDidMount() {
        console.log('>>> run componentDidMount')
    }

    render() {
        return (
            <>
                <AddComponent
                    addNewJob={this.addNewJob}
                />

                <ChildComponent
                    arrJobs={this.state.arrJobs}
                    deleteAJob={this.deleteAJob}
                />

            </>
        )
    }
}

export default MyComponent;
import React from 'react';
import './styles/App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';

const App = () => {
    return (
        <Router>
            <div className="App">
                <Header />
                <Switch>
                    <Route path="/" exact component={Home} />
                    {/* Add more routes here as needed */}
                </Switch>
                <Footer />
            </div>
        </Router>
    );
};

export default App;
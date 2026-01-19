import React from 'react';
import Banner from "../component/Banner";
import AboutUs from '../component/AboutUs';
import Packages from '../component/Packages';
import WinterCareTips from '../component/WinterCareTips';
import ExpertVets from '../component/ExpertVets';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <WinterCareTips></WinterCareTips>
            <Packages></Packages>
            <AboutUs></AboutUs>
            <ExpertVets></ExpertVets>
        </div>
    );
};

export default Home;
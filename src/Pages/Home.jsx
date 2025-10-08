import AppCard from '../Components/AppCard';
import playstoreimg from '../assets/fi_16076057.png'
import appstoreImg from '../assets/fi_5977575.png'
import heropng from '../assets/hero.png'
import AppcardLoader from '../Components/AppcardLoader';
import useApps from '../HOOKS/useApps';
import Apps from './Apps';
import { Link } from 'react-router';
const Home = () => {
    const data = useApps()
    const { apps, loading, error } = data
    const HomePageData = apps.slice(0, 8)
    console.log(HomePageData)
    return (
        <div>
            <h1 className='text-3xl font-bold text-center mt-10'>We Build <br />
                <span className=' bg-gradient-to-r from-[#632EE3]  to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
            <p className='text-center text-[#627382]'>At AppSpace, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br /> goal is to turn your ideas into digital experiences that truly make an impact.</p>
            <div className='flex justify-center gap-3 mt-5'>
                <div>
                    <a className='btn bg-white' href='https://play.google.com/store/games?hl=en'> <img className='w-[20px] h-[20px]' src={playstoreimg} alt="" />Google Play</a>
                </div>
                <div>
                    <a className='btn bg-white' href='https://www.apple.com/app-store/'><img className='w-[20px] h-[20px]' src={appstoreImg} alt="" />App Store</a>
                </div>
            </div>
            <div className='flex justify-center mt-10'>
                <img className='' src={heropng} alt="" />
            </div>
            <div className='bg-gradient-to-r from-[#632EE3] p-10 to-[#9F62F2]'>
                <h1 className='text-center text-xl font-semibold text-white'>Trusted by Millions, Built for You</h1>
                <div className='grid grid-cols-1 md:grid-cols-3  p-5'>
                    <div className='text-center'>
                        <p className='text-white'>Total Downloads</p>
                        <h2 className='text-white font-bold text-3xl'>29.6M</h2>
                        <p className='text-white'>21% more than last month</p>
                    </div>

                    <div className='text-center'>
                        <p className='text-white'>Total Reviews</p>
                        <h2 className='text-white font-bold text-3xl'>906K</h2>
                        <p className='text-white'>46% more than last month</p>
                    </div>

                    <div className='text-center'>
                        <p className='text-white'>Active Apps</p>
                        <h2 className='text-white font-bold text-3xl'>132+</h2>
                        <p className='text-white'>31 more will Launch</p>
                    </div>

                </div>
            </div>

            <h1 className='text-2xl mt-10 font-bold text-center'>Trending Apps</h1>
            <p className='text-center text-[#627382] '>Explore All Trending Apps on the Market developed by us</p>
            {
                loading ? (<AppcardLoader></AppcardLoader>) : (
                    <div className='mt-10 mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-screen-2xl mx-auto gap-2'>
                        {
                            HomePageData.map((App) => (
                                <AppCard App={App} key={App.id} />
                            ))}

                    </div>
                )
            }
            <div className='max-w-screen-2xl mx-auto flex justify-center'>
                <Link className="hover:scale-120 transition ease-in-out btn bg-gradient-to-r text-white w-[145px] mr-8 from-[#632EE3]  to-[#9F62F2]" to='/apps'>See all App</Link>

            </div>
        </div>
    );
};

export default Home;
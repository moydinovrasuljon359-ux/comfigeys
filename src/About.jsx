import { useState,useEffect } from 'react'
function About() {
    const [sanash, shanashniulash] = useState(0)
    const [box, boxulash] = useState(false)
    const [scroll, scrollulash] = useState(false)
    useEffect(() => {
        const scrollQilish = () => {
            if (window.scrollY > 300) {
                scrollulash(true)
            } else{
                scrollulash(false)
            }
                
        }
        window.addEventListener('scroll', scrollQilish)

        return () => {
            window.removeEventListener('scroll', scrollQilish)
        }
    }, [])
    return (
        <div className='text-white'>
            <h1>about page</h1>
            <button  onClick={() => shanashniulash(sanash +1)}>qo'shish</button>
        <br />
            <button onClick={() => shanashniulash(sanash -1)}>ayrish</button>
        <p>{sanash}</p>
        <button className='ml-[500px] rounded-full bg-white w-[50px] h-[50px]' onClick={() => boxulash(!box)}></button>
        <br />
        {/* {box ? <div className='w-[200px] h-[200px] bg-red-500'></div> : null} */}
        <div className={`w-[300px] h-[400px] bg-gray-800 transition-all duration-600 ml-[250px] rounded-[10px] mt-[10px] ${box ? 'opacity-100' : 'opacity-0'}`}>
        <img className='rounded-full w-[50px] h-[50px] flex itmes-center justify-center ml-[120px] mt-[20px]' src="/public/image.png " alt="" />
        <h1 className='text-white ml-[120px]'>profil 1</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
        <h1 className='m-[10px]'><i class="bi bi-lock-fill m-[10px]"></i>parol i avtomatichsiki</h1>
       
        </div>
         <div className='text-white p-[40px]'>
        <h1>scroll chiqish</h1>
        <div style={{height:"1500px"}}>
        {
            scroll && (
                <div style={{
                    positon:"fixed",
                    bottom:"20px",
                    right: "20px",
                    width: "100%",
                    height: "500px",
                    backgroundColor: "blue"
                }}>
                    <h1 className='text-[320px] flex items-center justify-center'>scroll ishladi</h1>
                </div>
            )
        }
        </div>
        </div>
        </div>
    )
}
export default About
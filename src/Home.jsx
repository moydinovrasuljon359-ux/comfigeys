import { useState } from 'react'
function Home() {
  const [sanash, shanashniulash] = useState(0)
  const [suv, suvlar] = useState(false);
  const [suvlaro, suvlari] = useState(false);
  const [suvlarim, suvlars] = useState(false);
  const [suvlarimm, suvlarss] = useState(false);
  const [suvlarimms, suvlarssm] = useState(false);
  const [suvlarimmsm, suvlarssms] = useState(false);
  const [suvlarimmsms, suvlarssmsm] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className=" text-white">
      <nav className="relative z-50 flex items-center justify-between px-[16px] py-[12px] lg:px-[32px] max-w-7xl mx-auto">
        <div>
          <img src="https://cambridgeonline.uz/images/logo-white.svg" alt="Cambridge" className="h-[32px] md:h-[40px]" />
        </div>

        <div className="hidden lg:flex items-center space-x-[24px] text-[#757880]">
          <button className="font-bold hover:text-white transition">Courses</button>
          <button className="font-bold hover:text-white transition">Branches</button>
          <button className="font-bold hover:text-white transition">Career</button>
          <button className="font-bold hover:text-white transition">IELTS Mock</button>
          <button className="font-bold hover:text-white transition">Check certificate</button>
        </div>

        <div className="flex items-center space-x-[8px] sm:space-x-[16px]">
          <button className="hidden sm:flex items-center text-sm font-medium">
            <img src="https://img.freepik.com/premium-vector/vector-illustration-historical-timeline-flag-great-britain-from-1707-1800_731533-1837.jpg?semt=ais_user_personalization&w=740&q=80" alt="EN" className="w-[20px] h-[12px] rounded mr-[4px]"
            />Eng <i className="bi bi-chevron-down ml-[4px]"></i></button>

          <button className="hidden sm:block bg-[#1DABF2] px-[16px] py-[8px] rounded-[8px] text-sm font-medium hover:shadow-lg hover:shadow-blue-500/50 transition">Public offer</button>

          <button className="bg-[#F8A700] px-[16px] py-[8px] rounded-[8px] text-sm font-medium transition hover:shadow-[0px_14px_8px_1px_rgba(248,167,0,0.44)] ">Log in</button>

          <button className="text-[24px] text-[#757880] hover:text-white transition"><i className="bi bi-brightness-low-fill"></i></button>
        </div>
      </nav>

      <div className="px-[16px] max-w-7xl mx-auto mt-[32px] md:mt-[48px]">
        <section className="flex flex-col-reverse md:flex-row items-center gap-[32px] md:gap-[48px]">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-[36px] sm:text-[48px] md:text-[64px] font-bold leading-tight">
              We don't just teach English, <br className="hidden sm:block" />
              we change people's lives!
            </h1>
            <p className="text-[#757880] text-[16px] sm:text-[18px] mt-[16px] max-w-lg mx-auto md:mx-0">
              In 11 years, Cambridge has contributed to the change of the lives of more than 100 000 young people
            </p>
            <button className="mt-[24px] bg-[#129EFA] px-[32px] py-[16px] rounded-[8px] text-[18px] font-medium hover:shadow-xl hover:shadow-blue-500/50 transition flex items-center gap-[8px] mx-auto md:mx-0">
              Sign up for first lesson <i className="bi bi-stars"></i>
            </button>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://cambridgeonline.uz/_ipx/f_webp/images/new-books.png"
              alt="Books"
              className="w-full max-w-md md:max-w-full h-auto"
            />
          </div>
        </section>
        <section className="mt-[64px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          <div className="bg-[#292D39] rounded-[16px] p-[20px] relative hover:bg-[#129EFA] transition cursor-pointer">
            <div className="w-[16px] h-[16px] bg-[#129EFA] rounded-full absolute top-[16px] right-[16px]"></div>
            <h2 className="text-[36px] font-bold">11+</h2>
            <p className="text-[#757880] text-[14px]">years of experience</p>
          </div>
          <div className="bg-[#292D39] rounded-[16px] p-[20px] relative hover:bg-[#ED500D] transition cursor-pointer">
            <div className="w-[16px] h-[16px] bg-[#ED500D] rounded-full absolute top-[16px] right-[16px]"></div>
            <h2 className="text-[36px] font-bold">100,000+</h2>
            <p className="text-[#757880] text-[14px]">students who have learned ENGLISH</p>
          </div>
          <div className="bg-[#292D39] rounded-[16px] p-[20px] relative hover:bg-[#F69800] transition cursor-pointer">
            <div className="w-[16px] h-[16px] bg-[#F69800] rounded-full absolute top-[16px] right-[16px]"></div>
            <h2 className="text-[36px] font-bold">14</h2>
            <p className="text-[#757880] text-[14px]">number of branches throught Uzbekistan</p>
          </div>
          <div className="bg-[#292D39] rounded-[16px] p-[20px] relative hover:bg-[#4DAD15] transition cursor-pointer">
            <div className="w-[16px] h-[16px] bg-[#4DAD15] rounded-full absolute top-[16px] right-[16px]"></div>
            <h2 className="text-[36px] font-bold">500+</h2>
            <p className="text-[#757880] text-[14px]">the number of employees in Cambridge</p>
          </div>
        </section>
      </div>

      <div className='ml-[150px]'>
        <div className="">
          <h1 className='mb-[10px] ml-[350px] text-[48px] font-bold'>Nega yoshlar bizni tanlashmoqda?</h1>
          <p className='text-center  text-[20px] text-[#CCD0D9] mb-[20px]'>Cambridge ingliz tili o'quv markazi 2014-yildan buyon yoshlarga ingliz tilini <br /> o'rgatib kelmoqda va hozirga kelib 14 ta filialga ega</p>
        </div>
        <div className="ml-[210px] ola relative ">

          <div className="p-[25px]  w-[376px] bg-[#292D39] rounded-[20px] h-[278px]">
            <img src="https://cambridgeonline.uz/_ipx/w_600/images/icons/support.svg" alt="" />
            <h3 className='text-[30px] mt-[10px]'>Bepul ikkinchi o'qituvchi</h3>
            <p className='text-[#94969C] text-sm lg:text-base mt-[10px]'>Mavzuni yaxshi o'zlashtirolmagan bo'lsangiz, yordamchi o'qituvchilar har doim yoningizda va istagan mavzuyingizni qayta tushuntirib berishadi.</p>
          </div>


          <div className="absolute left-[390px] top-[-15px] mt-[15px] p-[24px]  w-[364px] bg-[#292D39] rounded-[20px] h-[600px]">
            <img className='w-[286px] h-[294] m-[0_15px] mb-[50px]' src="https://cambridgeonline.uz/_ipx/w_600/images/teachers-list.png" alt="" />
            <h3 className='text-[30px] mt-[100px] '>Tajribali o'qituvchilar</h3>
            <p className='text-[#94969C] text-sm lg:text-base mt-[10px]'>Har bir o'qituvchi maxsus o'qitish kurslarini tamomlagan bo'lib, ularning IELTS natijalari 9.0 gacha. Bunday ustozlarni hech nimaga alishmaymiz.</p>
          </div>

          <div className="mt-[15px] p-[25px]  w-[376px] bg-[#292D39] rounded-[20px] h-[306px]">
            <img src="https://cambridgeonline.uz/_ipx/w_600/images/icons/test.svg" alt="" />
            <h3 className='text-[30px] mt-[10px]'>Test Markazi</h3>
            <p className='text-[#94969C] text-sm lg:text-base mt-[10px]'>Alohida test markazimiz mavjud u yerda siz, ham MOCK imtihonlarini ham haqiqiy IELTS imtihonini topshirishingiz mumkin. To'g'ri o'qidingiz, haqiqiy IELTS imtihonini Cambridgeda topshirasiz.</p>
          </div>

          <div className="absolute left-[768px]  top-[-15px]">


            <div className="mol mt-[15px] p-[25px]  w-[376px] bg-[#292D39] rounded-[20px] h-[278px]">
              <img src="https://cambridgeonline.uz/_ipx/w_600/images/icons/event.svg" alt="" />
              <h3 className='text-[30px] mt-[10px]'>Bepul Tadbirlar</h3>
              <p className='text-[#94969C] text-sm lg:text-base mt-[10px]'>Tennis, golf, mafia, kino, taniqli insonlar bilan suhbat va unutilmas sayohatlar, bularning barchasi Cambridge o'quvchilari uchun mutlaqo bepul.</p>
            </div>

            <div className="mt-[15px] p-[25px]  w-[376px] bg-[#292D39] rounded-[20px] h-[305px]">
              <img src="https://cambridgeonline.uz/_ipx/w_600/images/icons/co-working.svg" alt="" />
              <h3 className='text-[30px] mt-[5px]'>Co-working zonalar</h3>
              <p className='text-[#94969C] text-sm lg:text-base mt-[5px]'>Har bir filialimizda o'quvchilarimiz uchun maxsus co-working zonalar mavjud bo'lib, bu yerda siz darslardan ozod vaqtingiz ingliz tilini o'rganishingiz yoki qo'shimcha o'qituvchi bilan qolib ketgan darslaringizni qayta o'tishingiz mumkin.</p>
            </div>
          </div>
        </div>


        <div className="flex w-[1130px] p-[25px] mb-[50px] h-[306px] bg-[#292D39] ml-[215px] rounded-[20px] mt-[25px]">
          <div className="p-[px] w-[576px]">

            <img className='mt-[20px] mb-[30px]' src="https://cambridgeonline.uz/_ipx/w_600/images/icons/icon-bag.svg" alt="" />

            <div className="flex">


              <a className='text-[30px] font-bold flex mt-[-20px] mr-[10px]' href="#"> Be Student program </a>
              <svg className='' data-v-4088cf18="" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" class="group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110 transition-transform duration-200"><path d="M13 1L1 13" stroke="#CE5198" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M2.19995 1H13V11.8" stroke="#CE5198" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
            </div>

            <p className='text-[#94969C] mt-[10px]'>Bizning ingliz tili o'qituvchilarimiz Central Asian Universitetining Be Student ta'lim dasturida ishtirok etadi, bu esa ta'lim jarayonida yuqori akademik daraja va zamonaviy yondashuvni ta'minlaydi.</p>
          </div>
          <div className=" ">
            <img className='fixid mt-[0px] mb-[20px] w-[520px] z-[99] hover:w-[550px]' src="https://cambridgeonline.uz/_ipx/_/images/be-student-light.png" alt="" />

          </div>
        </div>

      </div>











      <div className="w-full py-[80px] text-[#fff]">
        <div className="max-w-[1180px] mx-auto px-4">


          <div className="text-center">
            <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-bold mb-2">
              Our teachers
            </h2>
            <p className="text-[16px] md:text-[18px] lg:text-[20px] text-[#999999] mb-10">
              Our teachers are real heroes, you can get acquainted with them below
            </p>
          </div>


          <div className="flex flex-col lg:flex-row gap-10">


            <div className="flex flex-col gap-5 items-center lg:items-start">

              <div className="bg-[#f8f9fa1a] w-full max-w-[280px] rounded-[20px] py-2 px-3 h-[76px] flex items-center">
                <img className="w-[55px] h-[55px]" src="https://app.cambridgeonline.uz/storage/site/13500b16-07b3-46c5-b2c2-4c2927e985a7_thumb.png" alt="" />
                <div className="ml-3">
                  <span className="text-[18px] md:text-[20px] font-bold">
                    Sardor Erkinov
                  </span>
                  <br />
                  <span className="opacity-50 text-[14px] md:text-[16px]">
                    IELTS 8.5
                  </span>
                </div>
              </div>



              <div className=" w-full max-w-[280px] rounded-[20px] py-2 px-3 h-[76px] flex items-center">
                <img className="w-[55px] h-[55px]" src="https://app.cambridgeonline.uz/storage/site/e52fa4ab-25a6-457e-85ee-f06330e647e3_thumb.png" alt="" />
                <div className="ml-3">
                  <span className="text-[18px] md:text-[20px] font-bold">
                    Jakhongir Abbasov
                  </span>
                  <br />
                  <span className="opacity-50 text-[14px] md:text-[16px]">
                    IELTS 8.0
                  </span>
                </div>
              </div>




              <div className="bg-[#] w-full max-w-[280px] rounded-[20px] py-2 px-3 h-[76px] flex items-center">
                <img className="w-[55px] h-[55px]" src="https://app.cambridgeonline.uz/storage/site/ff755a4e-26c0-4ccb-b383-8b138528af7e_thumb.png" alt="" />
                <div className="ml-3">
                  <span className="text-[18px] md:text-[20px] font-bold">
                    Alijon Rakhmatov
                  </span>
                  <br />
                  <span className="opacity-50 text-[14px] md:text-[16px]">
                    IELTS 8.0
                  </span>
                </div>
              </div>

            </div>


            <div className="flex justify-center">
              <video
                className="w-full max-w-[328px] h-auto rounded-[30px]"
                src="https://app.cambridgeonline.uz/storage/site/f297e4c5-256e-46cb-838e-84932efc98b8_poster.png"
                controls
              />
            </div>


            <div className="w-full lg:max-w-[492px]">

              <p className="text-[14px] md:text-[16px] lg:text-[18px] leading-relaxed">
                Mr. Sardor - I have won the “IELTS INSTRUCTOR OF 2023” award.
                My main goal is to produce as many high scores (7.0+) as possible.
                If you want to improve your writing and reading, you won't go wrong with me.
              </p>


              <div className="mt-10 flex flex-col sm:flex-row gap-5">

                <div className="flex-1 bg-[#f8f9fa1a] rounded-[20px] p-5 hover:bg-[#0d99ff] transition">
                  <div className="bg-[#0d99ff] rounded-full ml-auto w-[15px] h-[15px]"></div>
                  <h1 className="text-[32px] md:text-[40px] font-bold mt-2">6+</h1>
                  <p className="opacity-50 text-[14px] md:text-[16px]">
                    years of experience
                  </p>
                </div>

                <div className="flex-1 bg-[#f8f9fa1a] rounded-[20px] p-5 hover:bg-[#e60c20] transition">
                  <div className="bg-[#e60c20] rounded-full ml-auto w-[15px] h-[15px]"></div>
                  <h1 className="text-[32px] md:text-[40px] font-bold mt-2">2000+</h1>
                  <p className="opacity-50 text-[14px] md:text-[16px]">
                    students studied
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>


      <div>
        <div>
          <div className="w-full px-[15px] py-[40px]  min-h-screen">
            <div className="flex flex-col items-center mb-[40px]">
              <h1 className='text-[36px] md:text-[48px] font-bold text-white'>FAQ</h1>
              <p className='text-[18px] md:text-[20px] text-[#737373] text-center max-w-[600px]'>
                Get answers to frequently asked questions.
              </p>
            </div>
            <div className="max-w-[1140px] w-full mx-auto bg-[#292D39] rounded-[20px] p-[20px] md:p-[40px]">
              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    What does a hybrid education system mean?
                  </h1>

                </div>

              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    At what age do you accept students for your English courses?
                  </h1>

                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    Do you provide students with the necessary books, or do we need to purchase them ourselves?
                  </h1>

                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    What methods and systems of teaching English do you use?
                  </h1>

                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    How to use your free services?
                  </h1>

                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    How to determine your own level of knowledge of English before choosing a course?
                  </h1>

                </div>
              </div>

              <div className='py-[25px] border-b border-[#323232]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    How long does it take to learn English from scratch?
                  </h1>

                </div>
              </div>

              <div className='py-[25px]'>
                <div className="flex justify-between items-center gap-[20px]">
                  <h1 className='text-[18px] md:text-[22px] text-white leading-[1.4] font-medium'>
                    What is Cashback and how to get it?
                  </h1>
                </div>
              </div>

            </div>
          </div>
          <div className='w-full bg-[#292D39] mt-[40px] py-[40px] px-[20px] md:px-[60px] lg:px-[120px]'>
            <div className='max-w-[1440px] mx-auto'>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[40px] lg:gap-[60px]'>
                <div className='flex flex-col items-start'>
                  <img className='w-[180px] lg:w-[220px] mb-[20px]' src="https://cambridgeonline.uz/images/logo-white.svg" alt="Cambridge Logo" />
                </div>
                <div className='flex flex-col gap-[20px]'>
                  <h2 className='text-white text-[22px] lg:text-[24px] font-bold mt-[10px] '>Cambridge Learning Center</h2>
                  <div className='flex gap-[30px] lg:gap-[50px]'>
                    <div className='flex flex-col gap-[12px]'>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>Courses <i className="bi bi-arrow-up-right " onClick={() => window.location.href = "https://cambridgeonline.uz/en/courses"}></i></a>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>Career <i className="bi bi-arrow-up-right" onClick={() => window.location.href = "https://cambridgeonline.uz/en/vacancy"}></i></a>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>Check Certificate <i className="bi bi-arrow-up-right" onClick={() => window.location.href = "https://cambridgeonline.uz/en/check-certificate"}></i></a>
                    </div>
                    <div className='flex flex-col gap-[12px]'>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>Branches <i className="bi bi-arrow-up-right" onClick={() => window.location.href = "https://cambridgeonline.uz/en/branches"}></i></a>
                      <a href="#" className='text-[#737373] text-[18px] hover:text-white '>IELTS Mock <i className="bi bi-arrow-up-right" onClick={() => window.location.href = "https://cambridgeonline.uz/en/mock-exam"}></i></a>
                    </div>
                  </div>
                </div>
                <div className='flex flex-col gap-[20px]'>
                  <h2 className='text-white text-[22px] lg:text-[25px] font-bold'>Our contacts</h2>
                  <p className='text-[#737373] text-[18px] flex items-center gap-[10px]'>
                    <i className="bi bi-telephone text-[#0d99ff]"></i> +998 78 777 77 74
                  </p>
                </div>
                <div className='flex flex-col gap-[20px]'>
                  <h2 className='text-white text-[22px] lg:text-[25px] font-bold'>Our social media</h2>
                  <div className='flex gap-[20px] text-[#737373] text-[28px] lg:text-[32px] mb-[10px]'>
                    <i className="bi bi-youtube hover:text-red-600 cursor-pointer duration-200" onClick={() => window.location.href = "https://www.youtube.com/@CambridgeLearningCenter"}></i>
                    <i className="bi bi-instagram hover:text-pink-500 cursor-pointer duration-200"></i>
                    <i className="bi bi-telegram hover:text-blue-400 cursor-pointer duration-200" onClick={() => window.location.href = "https://t.me/cambridge_learning_center"}></i>
                  </div>
                  <button className='w-full md:w-[230px] h-[60px] bg-[#1CAAF1] rounded-[15px] text-white text-[16px] font-bold uppercase hover:bg-blue-600 duration-200 shadow-lg' onClick={() => window.location.href = "https://cambridgeonline.uz/en/online-pay"}
                  >
                    Online Payment
                  </button>

                </div>
              </div>
              <div className='border-t border-[#323232] ml-[-220px] mt-[60px] pt-[30px] flex justify-between items-center w-[1880px] '>
                <p className='text-[#737373] text-[14px] md:text-[16px] text-center  ml-[200px]'>
                  Copyright © 2024 Cambridge LLC. All Rights Reserved
                </p>
               
              </div>
               <a href="#" className='text-[#737373] text-[16px] hover:text-white ml-[1199px] absolute top-[4010px]'>
                  Public offer <i className="bi bi-arrow-up-right"></i>
                </a>
            </div>
          </div>
          <div className="w-[60px] m-[50px_auto] rounded-full">
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="  text-white p-[15px] rounded-full cursor-pointer flex justify-between items-center">
              <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 mt-[-2660px] ml-[505px]' >
                {isOpen ? "-" : "+"}
              </div>

            </div>

            {isOpen && (
              <div className="bg-[#1A1C26] p-[15px] text-[#737373] rounded-[8px] m-[10px_0_0_0] w-[1000px]  mt-[-1340px] absolute ml-[-500px] h-[30px]">
                It is based on the use of a separate online platform for each level and a learning course. A detailed description of the hybrid system is posted on our Instagram page. Also, if necessary, you can use the help of consultants from our centre for teaching English.
              </div>
            )}

          </div>
          <div className="w-[60px] m-[50px_auto] rounded-full">
            <div
              onClick={() => suvlar(!suv)}
              className="  text-white p-[15px] rounded-full cursor-pointer flex justify-between items-center">
              <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 mt-[-2660px] ml-[505px]' >
                {suv ? "+" : "+"}
              </div>

            </div>

            {suv && (
              <div className="bg-[#1A1C26] p-[15px] text-[#737373] rounded-[8px] m-[10px_0_0_0] w-[1000px]  mt-[-1330px] absolute ml-[-500px] h-[10px]">

                The minimum age is 13 years. Moreover, for all minor applicants, a prerequisite is to provide information about parents or guardians. All issues related to paying for English and passing exams will be addressed to them.
              </div>
            )}

          </div>
          <div className="w-[60px] m-[50px_auto] rounded-full">
            <div
              onClick={() => suvlari(!suvlaro)}
              className="  text-white p-[15px] rounded-full cursor-pointer flex justify-between items-center">
              <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 mt-[-2660px] ml-[505px]' >
                {suvlaro ? "+" : "+"}
              </div>

            </div>

            {suvlaro && (
              <div className="bg-[#1A1C26] p-[15px] text-[#737373] rounded-[8px] m-[10px_0_0_0] w-[1000px]  mt-[-1330px] absolute ml-[-500px] h-[10px]">
                All benefits and other learning materials our centre provides students immediately after paying for the selected English language course. In turn, the student is responsible for the availability of textbooks and manuals received during classes.
              </div>
            )}

          </div>
          <div className="w-[60px] m-[50px_auto] rounded-full">
            <div
              onClick={() => suvlars(!suvlarim)}
              className="  text-white p-[15px] rounded-full cursor-pointer flex justify-between items-center">
              <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 mt-[-2660px] ml-[505px]' >
                {suvlarim ? "+" : "+"}
              </div>

            </div>

            {suvlarim && (
              <div className="bg-[#1A1C26] p-[15px] text-[#737373] rounded-[8px] m-[10px_0_0_0] w-[1000px]  mt-[-1330px] absolute ml-[-500px] h-[10px]">
                It is based on the use of a separate online platform for each level and a learning course. A detailed description of the hybrid system is posted on our Instagram page. Also, if necessary, you can use the help of consultants from our centre for teaching English.
              </div>
            )}

          </div>
          <div className="w-[60px] m-[50px_auto] rounded-full">
            <div
              onClick={() => suvlarss(!suvlarimm)}
              className="  text-white p-[15px] rounded-full cursor-pointer flex justify-between items-center">
              <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 mt-[-2660px] ml-[505px]' >
                {suvlarimm ? "+" : "+"}
              </div>

            </div>

            {suvlarimm && (
              <div className="bg-[#1A1C26] p-[15px] text-[#737373] rounded-[8px] m-[10px_0_0_0] w-[1000px]  mt-[-1330px] absolute ml-[-500px] h-[10px]">
                It is based on the use of a separate online platform for each level and a learning course. A detailed description of the hybrid system is posted on our Instagram page. Also, if necessary, you can use the help of consultants from our centre for teaching English.
              </div>
            )}

          </div>
          <div className="w-[60px] m-[50px_auto] rounded-full">
            <div
              onClick={() => suvlarssm(!suvlarimms)}
              className="  text-white p-[15px] rounded-full cursor-pointer flex justify-between items-center">
              <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 mt-[-2660px] ml-[505px]' >
                {suvlarimms ? "+" : "+"}
              </div>

            </div>

            {suvlarimms && (
              <div className="bg-[#1A1C26] p-[15px] text-[#737373] rounded-[8px] m-[10px_0_0_0] w-[1000px]  mt-[-1330px] absolute ml-[-500px] h-[10px]">
                It is based on the use of a separate online platform for each level and a learning course. A detailed description of the hybrid system is posted on our Instagram page. Also, if necessary, you can use the help of consultants from our centre for teaching English.
              </div>
            )}

          </div>
          <div className="w-[60px] m-[50px_auto] rounded-full">
            <div
              onClick={() => suvlarssms(!suvlarimmsm)}
              className="  text-white p-[15px] rounded-full cursor-pointer flex justify-between items-center">
              <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 mt-[-2660px] ml-[505px]' >
                {suvlarimmsm ? "+" : "+"}
              </div>

            </div>

            {suvlarimmsm && (
              <div className="bg-[#1A1C26] p-[15px] text-[#737373] rounded-[8px] m-[10px_0_0_0] w-[1000px]  mt-[-1330px] absolute ml-[-500px] h-[10px]">
                It is based on the use of a separate online platform for each level and a learning course. A detailed description of the hybrid system is posted on our Instagram page. Also, if necessary, you can use the help of consultants from our centre for teaching English.
              </div>
            )}

          </div>
          <div className="w-[60px] m-[50px_auto] rounded-full">
            <div
              onClick={() => suvlarssmsm(!suvlarimmsms)}
              className="  text-white p-[15px] rounded-full cursor-pointer flex justify-between items-center">
              <div className='min-w-[40px] h-[40px] bg-[#0095FF] rounded-full flex items-center justify-center text-white text-[24px] cursor-pointer hover:bg-blue-600 mt-[-2660px] ml-[505px]' >
                {suvlarimmsms ? "+" : "+"}
              </div>

            </div>

            {suvlarimmsms && (
              <div className="bg-[#1A1C26] p-[15px] text-[#737373] rounded-[8px] m-[10px_0_0_0] w-[1000px]  mt-[-1320px] absolute ml-[-500px] h-[10px]">
                It is based on the use of a separate online platform for each level and a learning course. A detailed description of the hybrid system is posted on our Instagram page. Also, if necessary, you can use the help of consultants from our centre for teaching English.
              </div>
            )}

          </div>
        </div>
      </div>

    </div>


  )
}

export default Home
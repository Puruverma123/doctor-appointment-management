import { Bell, Calendar, Settings, Stethoscope, User } from 'lucide-react'
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Avatar } from '../ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '../ui/dropdown-menu'

const Header = ({ showDashboardNav = false }) => {


    const user = {
        type: 'patient',
        name: "",
        profileImage: "",
        email: ""
    }

    console.log(showDashboardNav)

    const isAuthenticated = false

    function dashboardNavigation() {

        if (!user || !showDashboardNav) return []


        if (user.type === 'patient') {
            console.log("True Patient")
            return [{
                label: "Appointements",
                icon: Calendar,
                href: '/patient/dashboard',
                active: window.location.pathname.includes('/patient/dashboard') || false

            }]
        }
        else if (user.type === 'doctor') {
            return [{
                label: "Dashboard",
                icon: Calendar,
                href: '/doctor/dashboard',
                active: window.location.pathname.includes('/doctor/dashboard') || false

            },
            {
                label: "Appointments",
                icon: Calendar,
                href: '/doctor/appointments',
                active: window.location.pathname.includes('/doctor/appointments') || false

            }]
        }

    }


    return (
        <div className='border-b bg-white/95 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 '>
            <div className="container mx-auto px-4 h-16 flex justify-between items-center">
                {/* left side */}

                <div className='flex items-center space-x-8'>
                    <Link href="/" className='flex items-center space-x-2'>
                        <div className='h-8 w-8 bg-gradient-to-br bg-blue-600 bg-blue-700 rounded-lg flex justify-center items-center'>
                            <Stethoscope className='w-5 h-5 text-white' />
                        </div>
                        <div className='text-2xl font-bold bg-gradient-to-br bg-blue-600 bg-blue-700 bg-clip-text text-transparent'>
                            Medicare+
                        </div>
                    </Link>

                    {
                        isAuthenticated && showDashboardNav && (
                            <nav className='hidden md:flex items-center space-x-6'>
                                {
                                    dashboardNavigation().map((item, index) => {
                                        <Link
                                            key={index}
                                            href={item?.href}
                                            className={`flex items-center space-x-1 transition-colors ${item.active
                                                ? "text-blue-600 font-semibold"
                                                : "text-gray-600 hover:text-blue-600"
                                                }`}
                                        >
                                            <item.icon className='h-4 w-4 ' />
                                            <span className='text-sm font-medium'>
                                                {item.label}
                                            </span>
                                        </Link>

                                    })
                                }
                            </nav>
                        )
                    }
                </div>

                {
                    isAuthenticated && showDashboardNav ? (
                        <div className='flex justify-center space-x-4'>
                            <Button variant='ghost' size="sm" className="relative">
                                <Bell className='w-5 h-5'>
                                    <Badge className='absolute -top-1 -right-1 w-5 h-5 text-xs bg-red-500 hover:bg-red-600'>
                                        4
                                    </Badge>

                                </Bell>
                            </Button>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="flex itesm-center space-x-2 px-2">
                                        <Avatar className="h-10 w-10">
                                            <AvatarImage src={`https://github.com/shadcn.png || ${user?.profileImage}`} alt="@shadcn" />
                                            <AvatarFallback className="bg-blue-100 text-blue-600 text-sm font-medium">{user?.nam?.charAt(0)?.toUpperCase()}</AvatarFallback>
                                        </Avatar>

                                        <div className='hidden md:block text-left'>
                                            <p className='text-sm font-medium text-gray-900'>
                                                {user?.name}
                                            </p>
                                            <p className='text-sm text-gray-500 capitalize'>
                                                {user?.type}
                                            </p>
                                        </div>

                                    </Button>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuLabel>
                                        <div className='flex items-center space-x-2'>
                                            <Avatar className="h-10 w-10">
                                                <AvatarImage src={`https://github.com/shadcn.png || ${user?.profileImage}`} alt="@shadcn" />
                                                <AvatarFallback className="bg-blue-100 text-blue-600">{user?.nam?.charAt(0)?.toUpperCase()}</AvatarFallback>

                                                <div className='flex-1 min-w-0'>
                                                    <p className=' font-medium truncate'>
                                                        {user?.name}
                                                    </p>
                                                    <p className='text-sm text-gray-500 truncate max-w-[144px]'>
                                                        {user?.email}
                                                    </p>
                                                </div>
                                            </Avatar>
                                        </div>

                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator >
                                        <DropdownMenuItem asChild>
                                            <Link href={`/${user.type}/profile`} className='flex items-center '>
                                                <User className='w-4 h-4 mr-2' />
                                                Profile
                                            </Link>
                                        </DropdownMenuItem>
                                    </DropdownMenuSeparator>
                                    <DropdownMenuSeparator >
                                        <DropdownMenuItem asChild>
                                            <Link href={`/${user.type}/settings`} className='flex items-center '>
                                                <Settings className='w-4 h-4 mr-2' />
                                                Setting
                                            </Link>
                                        </DropdownMenuItem>
                                    </DropdownMenuSeparator>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    ) : <>
                        <div className='flex items-center justify-center space-x-3'>
                            {
                                !isAuthenticated ? (
                                    <>
                                        <Link href="/login/patient">
                                            <Button variant="ghost" className="text-blue-900 font-medium rounded-full hover:text-blue-700">
                                                Log in
                                            </Button>
                                        </Link>
                                        <Link href="/signup/patient" className='hidden md:block'>
                                            <Button className="bg-gradient-to-r bg-blue-600 bg-blue-700 font-medium hover:text-white hover:to-blue-800  rounded-full px-6">
                                                Book Consulation
                                            </Button>
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <div className='flex items-center space-x-4'>
                                            <span className='hidden md:block text-sm text-gray-700 font-medium whitespace-nowrap'>
                                                Welecome,&nbsp;{user?.name}
                                            </span>

                                            <Link href={`/login/${user?.type}`}>
                                                <Button variant="ghost" className="text-blue-900 font-medium hover:text-blue-700">
                                                    Dashboard
                                                </Button>
                                            </Link>
                                        </div>
                                    </>
                                )
                            }
                        </div>

                    </>
                }
            </div>
        </div >
    )
}

export default Header
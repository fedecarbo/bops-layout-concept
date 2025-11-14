'use client'

import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, TransitionChild } from '@headlessui/react'
import {
  Bars3Icon,
  HomeIcon,
  FolderIcon,
  DocumentTextIcon,
  MapIcon,
  ChatBubbleLeftRightIcon,
  DocumentCheckIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon, current: true },
  { name: 'Applications', href: '/applications', icon: FolderIcon, current: false },
  { name: 'Documents', href: '/documents', icon: DocumentTextIcon, current: false },
  { name: 'Site Plans', href: '/site-plans', icon: MapIcon, current: false },
  { name: 'Consultations', href: '/consultations', icon: ChatBubbleLeftRightIcon, current: false },
  { name: 'Reports', href: '/reports', icon: DocumentCheckIcon, current: false },
]

const tasks = [
  { id: 1, name: 'Check Application Details', href: '/', initial: '1', current: true },
  { id: 2, name: 'Site Assessment', href: '/tasks/site-assessment', initial: '2', current: false },
  { id: 3, name: 'Planning Policy', href: '/tasks/planning-policy', initial: '3', current: false },
  { id: 4, name: 'Consultation Review', href: '/tasks/consultation', initial: '4', current: false },
  { id: 5, name: 'Decision Notice', href: '/tasks/decision', initial: '5', current: false },
]

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      <div>
        <Dialog open={sidebarOpen} onClose={setSidebarOpen} className="relative z-50 lg:hidden">
          <DialogBackdrop
            transition
            className="fixed inset-0 bg-gray-900/80 transition-opacity duration-300 ease-linear data-closed:opacity-0"
          />

          <div className="fixed inset-0 flex">
            <DialogPanel
              transition
              className="relative mr-16 flex w-full max-w-xs flex-1 transform transition duration-300 ease-in-out data-closed:-translate-x-full"
            >
              <TransitionChild>
                <div className="absolute top-0 left-full flex w-16 justify-center pt-5 duration-300 ease-in-out data-closed:opacity-0">
                  <button type="button" onClick={() => setSidebarOpen(false)} className="-m-2.5 p-2.5">
                    <span className="sr-only">Close sidebar</span>
                    <XMarkIcon aria-hidden="true" className="size-6 text-white" />
                  </button>
                </div>
              </TransitionChild>

              {/* Mobile Sidebar */}
              <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-indigo-800 px-6 pb-2 ring-1 ring-white/10">
                <div className="flex h-16 shrink-0 items-center">
                  <h1 className="text-xl font-bold text-white">Planning Portal</h1>
                </div>
                <nav className="flex flex-1 flex-col">
                  <ul role="list" className="flex flex-1 flex-col gap-y-7">
                    <li>
                      <ul role="list" className="-mx-2 space-y-1">
                        {navigation.map((item) => (
                          <li key={item.name}>
                            <a
                              href={item.href}
                              className={classNames(
                                item.current
                                  ? 'bg-indigo-950/25 text-white'
                                  : 'text-indigo-100 hover:bg-indigo-950/25 hover:text-white',
                                'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                              )}
                            >
                              <item.icon
                                aria-hidden="true"
                                className={classNames(
                                  item.current ? 'text-white' : 'text-indigo-100 group-hover:text-white',
                                  'size-6 shrink-0',
                                )}
                              />
                              {item.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                    <li>
                      <div className="text-xs/6 font-semibold text-indigo-100">Assessment Tasks</div>
                      <ul role="list" className="-mx-2 mt-2 space-y-1">
                        {tasks.map((task) => (
                          <li key={task.name}>
                            <a
                              href={task.href}
                              className={classNames(
                                task.current
                                  ? 'bg-indigo-950/25 text-white'
                                  : 'text-indigo-100 hover:bg-indigo-950/25 hover:text-white',
                                'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                              )}
                            >
                              <span className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-indigo-500/50 bg-indigo-700 text-[0.625rem] font-medium text-white">
                                {task.initial}
                              </span>
                              <span className="truncate">{task.name}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </DialogPanel>
          </div>
        </Dialog>

        {/* Static sidebar for desktop */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
          <div className="relative flex grow flex-col gap-y-5 overflow-y-auto bg-indigo-800 px-6 after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-white/10">
            <div className="flex h-16 shrink-0 items-center">
              <h1 className="text-xl font-bold text-white">Planning Portal</h1>
            </div>
            <nav className="flex flex-1 flex-col">
              <ul role="list" className="flex flex-1 flex-col gap-y-7">
                <li>
                  <ul role="list" className="-mx-2 space-y-1">
                    {navigation.map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          className={classNames(
                            item.current
                              ? 'bg-indigo-950/25 text-white'
                              : 'text-indigo-100 hover:bg-indigo-950/25 hover:text-white',
                            'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                          )}
                        >
                          <item.icon
                            aria-hidden="true"
                            className={classNames(
                              item.current ? 'text-white' : 'text-indigo-100 group-hover:text-white',
                              'size-6 shrink-0',
                            )}
                          />
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li>
                  <div className="text-xs/6 font-semibold text-indigo-100">Assessment Tasks</div>
                  <ul role="list" className="-mx-2 mt-2 space-y-1">
                    {tasks.map((task) => (
                      <li key={task.name}>
                        <a
                          href={task.href}
                          className={classNames(
                            task.current
                              ? 'bg-indigo-950/25 text-white'
                              : 'text-indigo-100 hover:bg-indigo-950/25 hover:text-white',
                            'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                          )}
                        >
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-indigo-500/50 bg-indigo-700 text-[0.625rem] font-medium text-white">
                            {task.initial}
                          </span>
                          <span className="truncate">{task.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="-mx-6 mt-auto">
                  <a
                    href="/profile"
                    className="flex items-center gap-x-4 px-6 py-3 text-sm/6 font-semibold text-white hover:bg-indigo-950/25"
                  >
                    <div className="size-8 rounded-full bg-indigo-950 flex items-center justify-center outline -outline-offset-1 outline-white/10">
                      <span className="text-sm font-medium">CO</span>
                    </div>
                    <span className="sr-only">Your profile</span>
                    <span aria-hidden="true">Case Officer</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Mobile header */}
        <div className="sticky top-0 z-40 flex items-center gap-x-6 bg-indigo-800 px-4 py-4 shadow-xs after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10 sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="-m-2.5 p-2.5 text-indigo-200 hover:text-white lg:hidden"
          >
            <span className="sr-only">Open sidebar</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
          <div className="flex-1 text-sm/6 font-semibold text-white">Dashboard</div>
          <a href="/profile">
            <span className="sr-only">Your profile</span>
            <div className="size-8 rounded-full bg-indigo-950 flex items-center justify-center outline -outline-offset-1 outline-white/10">
              <span className="text-xs font-medium text-white">CO</span>
            </div>
          </a>
        </div>

        {/* Main content */}
        <main className="py-10 lg:pl-72">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              {/* Task Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white font-semibold">
                    1
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">Check Application Details</h1>
                    <p className="mt-1 text-sm text-gray-600">Review and verify the planning application information</p>
                  </div>
                </div>
              </div>

              {/* Application Details Card */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <h2 className="text-lg font-semibold text-gray-900">Application Information</h2>
                </div>

                <div className="p-6 space-y-6">
                  {/* Application Reference */}
                  <div>
                    <label className="text-sm font-medium text-gray-700">Application Reference</label>
                    <p className="mt-1 text-base text-gray-900">PA/2024/00123</p>
                  </div>

                  {/* Application Type */}
                  <div>
                    <label className="text-sm font-medium text-gray-700">Application Type</label>
                    <p className="mt-1 text-base text-gray-900">Full Planning Permission</p>
                  </div>

                  {/* Site Address */}
                  <div>
                    <label className="text-sm font-medium text-gray-700">Site Address</label>
                    <p className="mt-1 text-base text-gray-900">
                      15 High Street<br />
                      Anytown<br />
                      AN1 2BC
                    </p>
                  </div>

                  {/* Proposal */}
                  <div>
                    <label className="text-sm font-medium text-gray-700">Proposal</label>
                    <p className="mt-1 text-base text-gray-900">
                      Erection of two-storey rear extension to existing dwelling house
                    </p>
                  </div>

                  {/* Applicant Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Applicant Name</label>
                      <p className="mt-1 text-base text-gray-900">John Smith</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Agent Name</label>
                      <p className="mt-1 text-base text-gray-900">ABC Planning Consultants</p>
                    </div>
                  </div>

                  {/* Key Dates */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Date Received</label>
                      <p className="mt-1 text-base text-gray-900">15 Oct 2024</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Valid Date</label>
                      <p className="mt-1 text-base text-gray-900">22 Oct 2024</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Target Date</label>
                      <p className="mt-1 text-base font-semibold text-red-600">20 Dec 2024</p>
                    </div>
                  </div>

                  {/* Documents */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-3">Submitted Documents</label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-sm text-gray-900">Application Form</span>
                        </div>
                        <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">View</a>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-sm text-gray-900">Site Location Plan</span>
                        </div>
                        <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">View</a>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-sm text-gray-900">Proposed Plans and Elevations</span>
                        </div>
                        <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">View</a>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-sm text-gray-900">Design and Access Statement</span>
                        </div>
                        <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">View</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end gap-3">
                <button className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                  Save for Later
                </button>
                <a
                  href="/tasks/site-assessment"
                  className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                >
                  Continue to Next Task
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

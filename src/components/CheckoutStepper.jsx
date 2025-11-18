import React from 'react'
import { useEffect } from 'react'
import { useRef } from 'react'
import { useState } from 'react'
import './checkout-stepper.css'

function CheckoutStepper({ config = [] }) {
    const [currentStep, setCurrentStep] = useState(1)
    const [isCompleted, setIsCompleted] = useState(false)
    const [width, setWidth] = useState({
        widthLeft: 0,
        widthRight: 0
    })
    const stepRef = useRef([])

    const ActiveComponent = config[currentStep - 1]?.Component

    const handleNext = () => {
        setCurrentStep(prev => {
            if (prev === config.length) {
                setIsCompleted(true)
                return prev
            } else {
                return prev + 1
            }
        })
    }

    const calcProgressWidth = () => {
        return ((currentStep - 1) / (config.length - 1)) * 100
    }

    useEffect(() => {
        setWidth({
            widthLeft: stepRef.current[0].offsetWidth / 2,
            widthRight: stepRef.current[config.length - 1].offsetWidth / 2
        })
    }, [stepRef])

    if (!config.length) <></>
    return (
        <>
            <div className='stepper'>
                {config.map((step, index) => (
                    <div
                        ref={(el) => (stepRef.current[index] = el)}
                        key={step.name} className={`step ${currentStep > index + 1 || isCompleted ? 'complete' : ''} ${currentStep === index + 1 ? 'active' : ""}`}>
                        <div className='step-number'>{currentStep > index + 1 || isCompleted ? (
                            <span>&#10003;</span>
                        ) : (
                            index + 1
                        )}</div>
                        <div className='step-name'>{step.name}</div>
                    </div>
                ))}
                <div className="progress-bar"
                    style={{
                        width: `calc(100% - ${width.widthLeft + width.widthRight}px)`,
                        marginLeft: width.widthLeft,
                        marginRight: width.widthRight
                    }}
                >
                    <div className="progress" style={{ width: `${calcProgressWidth()}%` }}></div>
                </div>
            </div>

            <ActiveComponent />

            {!isCompleted && (
                <button className='btn' onClick={handleNext}>{currentStep === config.length ? "Finish" : "Next"}</button>
            )}
        </>
    )
}

export default CheckoutStepper
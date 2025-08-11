import React, { useState, useRef } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import { CalendarDays } from 'lucide-react';

const PersianDatePickerWithIconPass = ({
    placeholder = "تاریخ صدور*",
    value,
    onChange,
}) => {
    const [date, setDate] = useState(value || null);
    const datePickerRef = useRef();

    const handleChange = (selectedDate) => {
        setDate(selectedDate);
        if (onChange) onChange(selectedDate);
    };

    return (
        <div className="relative w-full">
            <DatePicker
                ref={datePickerRef}
                value={date}
                onChange={handleChange}
                calendar={persian}
                locale={persian_fa}
                calendarPosition="bottom-right"
                render={
                    <div
                        onClick={() => datePickerRef.current.openCalendar()}
                        className="flex items-center justify-between gap-2 w-full h-10 px-3  dark:border-gray-600 dark:bg-gray-800 text-m cursor-pointer"
                    >
                        <span className={date ? "text-black dark:text-white" : "text-gray-500"}>
                            {date ? date.toString() : placeholder}
                        </span>
                        
                        <CalendarDays className="text-gray-600 mr-12" ></CalendarDays>
                    </div>
                }
            />
        </div>
    );
};

export default PersianDatePickerWithIconPass;

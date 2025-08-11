import { useState } from "react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from 'lucide-react';
import PersianDatePickerWithIconPass from "../components/PersianDatePickerWithIconPass";
import PersianDatePickerWithIconBirth from "../components/PersianDatePickerWithIconBirth";


function Formdrive() {
    const [formData, setFormData] = useState({
        name: "",
        lastName: "",
        fatherName: "",
        gender: "",
        passportNumber: "",
        placeIssue: "",
        nationalCode: "",
        birthPlace: "",
        birthDate: "",
        address: "",
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        const newErrors = {};
        Object.entries(formData).forEach(([key, value]) => {
            if ((typeof value === "string" && !value.trim()) ||
                (value === null && (key === "birthDate" || key === "issueDate"))) {
                newErrors[key] = "پر کردن این بخش ضروری است";

            }

        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            console.log("فرم با موفقیت ارسال شد", formData);


        }
    };



    return (
        <div className="bg-gray-200  w-[390px] h-[844px mx-auto border border-gray-300 shadow-lg">
            <div className="flex justify-end cursor-pointer"> <ChevronLeft /></div>
            <div className="  space-y-6">

                <div className="flex justify-center font-semibold text-2xl mb-10">اطلاعات کاربردی </div>
                <div>
                    <Input name="name" value={formData.name} onChange={handleChange} placeholder=" نام*"></Input>
                    {errors.name && <p className="mt-1 mr-2  text-red-500 text-sm">{errors.name}</p>}

                </div>
                <div>
                    <Input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="نام خانوادگی*"></Input>
                    {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}

                </div>
                <div className="w-full flex justify-between gap-4 ">
                    <div className="w-1/2">
                        <Input name="fatherName" value={formData.fatherName} onChange={handleChange} placeholder="نام پدر*"></Input>
                        {errors.fatherName && <p className="text-red-500 text-sm">{errors.fatherName}</p>}

                    </div>

                    <div className="w-1/2 flex-col ">
                        <div className="">
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className="p-2.5 w-full h-full bg-white  border-1 border-gray-400 rounded-sm text-gray-500"
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    جنسیت*
                                </option>
                                <option value="female">زن</option>
                                <option value="male">مرد</option>
                            </select>
                            {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}

                        </div>


                    </div>
                </div>
                <div>
                    <Input name="passportNumber" value={formData.passportNumber} onChange={handleChange} placeholder="شماره شناسنامه*"></Input>
                    {errors.passportNumber && <p className="text-red-500 text-sm">{errors.passportNumber}</p>}

                </div>
                <div className="flex justify-between gap-4 w-full">
                    <div className="w-1/2">
                        <Input name="placeIssue" value={formData.placeIssue} onChange={handleChange} placeholder=" محل صدور*"></Input>
                        {errors.placeIssue && <p className="text-red-500 text-sm">{errors.placeIssue}</p>}
                    </div>
                    <div className="w-1/2 h-11  bg-white  border-1 border-gray-400 rounded-sm">

                        <div className="">

                            <PersianDatePickerWithIconPass
                                value={formData.issueDate}
                                onChange={(date) => setFormData(prev => ({ ...prev, issueDate: date }))}></PersianDatePickerWithIconPass>
                            {errors.issueDate && <p className="mt-1 mr-2  text-red-500 text-sm">{errors.issueDate}</p>}


                        </div>
                    </div>
                </div>
                <div><Input name="nationalCode" value={formData.nationalCode} onChange={handleChange} placeholder="کد ملی*"></Input>
                    {errors.nationalCode && <p className="text-red-500 text-sm">{errors.nationalCode}</p>}

                </div>

                <div className="flex justify-between gap-4 w-full">
                    <div className="w-1/2">
                        <Input name="birthPlace" value={formData.birthPlace} onChange={handleChange} placeholder="محل تولد*" />
                        {errors.birthPlace && <p className="text-red-500 text-sm">{errors.birthPlace}</p>}
                    </div>
                    <div className="w-1/2 h-11 bg-white  border-1 border-gray-400 rounded-sm">

                        <div className="">

                            <PersianDatePickerWithIconBirth
                                value={formData.birthDate}
                                onChange={(date) => setFormData(prev => ({ ...prev, birthDate: date }))}></PersianDatePickerWithIconBirth>
                            {errors.birthDate && <p className="mt-1 mr-2  text-red-500 text-sm">{errors.birthDate}</p>}


                        </div>
                    </div>
                </div>


                <div>
                    <Input name="address" value={formData.address} onChange={handleChange} placeholder="آدرس*"></Input>
                    {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}

                </div>
                <div className="border border-gray-400 w-full h-52 overflow-hidden rounded-sm">
                    <div className="bg-white p-3 pr-4  text-xl ">مشهد | بلوار هفت تیر، هفت تیر 30، پلاک 13</div>
                    <iframe
                        src="https://maps.google.com/maps?q=36.32442537580785,59.497909855972075&z=15&output=embed"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
                <div className="w-full">
                    <Button type="button" onClick={handleSubmit} className="w-full bg-orange-500 h-11 text-white cursor-pointer" variant="outline">ثبت اطلاعات</Button>
                </div>
                <div className="border-2">


                </div>

            </div>


        </div>
    )


}


export default Formdrive
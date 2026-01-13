import { useForm } from "react-hook-form";
import { useState } from "react";
import '../../index.css';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';

const SignIn = () => {

    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();


    const onSubmit = (data) => {
        reset();
    }

    const [phone, setPhone] = useState();

    const countryData = watch("country");



    return (
        <>
            <h1>SignIn Page</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        {...register("email", { required: 'Email is required' })}
                        type="email"
                        name="email"
                        id="email"
                    /><br />
                    {errors?.email && (
                        <small>please enter your email</small>
                    )}
                </div>

                <div>
                    <label htmlFor="phone">Phone</label>
                    <PhoneInput
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={setPhone}/>
                </div>

                 <div>
                    <label htmlFor="phone">Phone:</label>
                    <input
                        {...register("phone", { required: 'Phone is required' })}
                        type="tel"
                        name="phone"
                        id="phone"
                    /><br />
                    {errors?.phone && (
                        <small>please enter your phone</small>
                    )}
                </div>
                    

                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        {...register("password",
                        { 
                            required: 'Password is required' ,
                            minLength: { value: 6, message: 'Password must be at least 6 characters long' }
                        })}
                        type="password"
                        name="password"
                        id="password"
                    /><br />
                    {errors?.password && (
                        <small>{errors?.password?.message}</small>
                    )}
                </div>

                <div>
                    <label htmlFor="country">Country:</label>
                    <select
                        {...register("country", { required: 'Country is required' })}
                        type="text"
                        name="country"
                        id="country"
                    >
                        <option value="">Select Country</option>
                        <option>Afghanistan</option>
                        <option>Iran</option>
                        <option>Germany</option>
                        <option>Italy</option>

                    </select>
                    {errors?.country && (
                        <small>{errors?.country?.message}</small>
                    )}
                </div>

                {countryData && (
                    <div>
                        <label htmlFor="province">Province:</label>
                        <select
                            {...register("province", { required: 'Province is required' })}
                            type="text"
                            name="province"
                            id="province"
                        >
                            <option value="">Select Province</option>
                            {countryData === "Afghanistan" && (
                                <>
                                    <option>Kabul</option>
                                    <option>Herat</option>
                                </>
                            )}

                            {countryData === "Iran" && (
                                <>
                                    <option>Tehran</option>
                                    <option>Mashhad</option>
                                </>
                            )}


                            {countryData === "Germany" && (
                                <>
                                    <option>Franfurt</option>
                                    <option>Berlin</option>
                                </>
                            )}

                            {countryData === "Italy" && (
                                <>
                                    <option>Rome</option>
                                    <option>Milan</option>
                                </>
                            )}

                        </select>
                        {errors?.province && (
                            <small>{errors?.province?.message}</small>
                        )}
                    </div>
                )}







                <div>
                    <input type="submit" value="SignIn" />
                </div>
            </form>
        </>
    );
}

export default SignIn;
import React from 'react';
import API from '../components/api';

function Dashboard() {

   // const checkpoint = async () => {
        //try {
          //  const response = await API.get("/api/get");

           // console.log(response.data);

      //  } catch (error) {
            // console.log("API Error:", error);
       // }
   // };

   // return (
       // <div>
           // <h1>Dashboard</h1>

            //<button onClick={checkpoint}>
              //  Get API Data
           // </button>
        //</div>
   // );
      const [userdata, setUserdata] = React.useState([]);

    const getdata = () => {

        API.get("/api/user/getusers")
            .then((response) => {

                console.log(response.data);

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }

            })
            .catch((error) => {
                console.log("API Error:", error);
            });

    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 p-8">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-indigo-900 text-center mb-8">
                    User Dashboard
                </h1>

                <div className="bg-white rounded-xl shadow-xl p-6">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-xl font-semibold text-gray-800">
                            User Details
                        </h2>

                        <button
                            onClick={getdata}
                            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
                        >
                            Get Users
                        </button>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full border-collapse">

                            <thead>
                                <tr className="bg-indigo-600 text-white">

                                    <th className="p-4 text-left rounded-tl-lg">
                                        S.NO
                                    </th>

                                    <th className="p-4 text-left">
                                        User ID
                                    </th>

                                    <th className="p-4 text-left">
                                        Name
                                    </th>

                                    <th className="p-4 text-left">
                                        Email
                                    </th>

                                    <th className="p-4 text-left rounded-tr-lg">
                                        Age
                                    </th>

                                </tr>
                            </thead>

                            <tbody>

                                {userdata.map((user, index) => (

                                    <tr
                                        key={user._id}
                                        className="border-b border-gray-200 hover:bg-indigo-50 transition duration-200">

                                        <td className="p-4 text-gray-700"> {index + 1}</td>

                                        <td className="p-4 text-gray-600 text-sm"> {user._id}</td>

                                        <td className="p-4 font-semibold text-gray-800"> {user.name}</td>

                                        <td className="p-4 text-gray-700"> {user.email} </td>

                                        <td className="p-4 text-gray-700"> {user.age} </td>

                                    </tr>

                                ))}

                            </tbody>
                        </table>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <p className="bg-indigo-100 text-indigo-800 px-5 py-3 rounded-lg font-bold">
                            Total Users: {userdata.length}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Dashboard;
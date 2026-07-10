import React, { useEffect } from 'react'
import NavigationBar from './NavigationBar'
import { useState } from 'react'
import axios from 'axios'


const ViewHouseboat = () => {


  const[data,changeData]=useState([])

  const fetchData = () =>{
    axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/houseboat.json").
    then((res)=>{
        changeData(res.data)
    }

    ).catch()
  }
  useEffect(()=>{
    fetchData()
  },[])

  return (
    <div>
        <NavigationBar/>
        <div className="container">
          <h2 className="text-center">View All HouseBoats</h2>
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <div className="row g-3">
                    {data.map(
                      (value,index) =>{
                        return(
                          <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                    <div class="card">
                      <img src={value.image} class="card-img-top"style={{ height: "220px",}} alt="..."/>
                      <div class="card-body">
                        <p class="card-text"><strong>Boat Name:</strong> {value.boatName}</p>
                        <p class="card-text"><strong>Category:</strong> {value.category}</p>
                        <p class="card-text"><strong>Bedrooms:</strong>{value.bedrooms}</p>
                        <p class="card-text"><strong>Capacity:</strong>{value.capacity}</p>
                        <p class="card-text"><strong>Price Per Night:</strong>{value.pricePerNight}</p>
                        <p class="card-text"><strong>Route:</strong>{value.route}</p>
                        <span class="badge bg-success">Add to cart</span>
                      </div>
                </div>
            </div>

                        )

                      }
                    )}


                  
                    
                
                
        </div>
        </div>

    </div>
    </div>
    </div>
    
  )
}

export default ViewHouseboat
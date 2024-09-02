// components/Sidebar.js
import styled from "styled-components";

const SidebarWrapper = styled.div`
  width: 250px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  background: rgb(56, 161, 219);
  background: linear-gradient(
    90deg,
    rgba(56, 161, 219, 1) 0%,
    rgba(91, 70, 150, 1) 100%
  );
`;

const SidebarItem = styled.div`
  margin: 15px 0;
  cursor: pointer;  
    padding: 2px 3px;
    border-radius: 5px;
    transition:transform 0.2s ease-in-out;
    background: rgba(255, 255, 255, 0.2);
   backdrop-filter: blur(10px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    &:hover{
    transform:scale(1.05);
    }


  }
`;
const ProfileSection = styled.div`
  width: 100%;
  text-align: center;
  margin-bottom: 20px;
  color: white;
  padding: 10px;
  border-radius: 8px;
`;

const Sidebar = () => {
  const sideMenuArray = [{ id: 1, value: "Home page Customization" }];
  return (
    <SidebarWrapper>
      <ProfileSection>
        <img src="/assets/images/profileImage/admin.png" alt="Admin Image" />
        <h3>admin@gmail.com</h3>
      </ProfileSection>
      {sideMenuArray &&
        sideMenuArray?.map((item, index) => (
          <SidebarItem>{item.value}</SidebarItem>
        ))}
    </SidebarWrapper>
  );
};

export default Sidebar;

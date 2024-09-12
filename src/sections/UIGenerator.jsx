"use client";

import React from "react";
import styles from "@/styles/styles";

const UIGenerator = ({
    layout = [
        {
            component: "div",
            props: {
              
                style: {
                    minHeight: "100px",
                    background: "red",
                    display: 'flex',
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "10px",
                    padding: "10px",
                }
            },
            children: {
                component: "div",
                props: {
                    style: {
                        minHeight: "50px",
                        background: "blue",
                    }
                },
                children: {
                    component: "p",
                     eventListener: "onClick",
                     eventFunction: () => {
                       alert("This is a paragraph")
                     },
                    props: {
                        style: {
                            fontSize: "16px",
                            color: "white",
                        }
                    },
                    value: "This is a paragraph"
                },
            },
        },
    ]
}) => {
    const renderComponent = (obj) => {

        const Component = obj.component;

        const eventProps = obj.eventListener
            ? { [obj.eventListener]: obj.eventFunction }
            : {};

        return (
            <Component key={Math.random()} {...obj.props} {...eventProps}>
                {obj.value && obj.value}
                {obj.children ? renderComponent(obj.children) : null}
            </Component >
        );
    };

    return (
        <>
            {layout?.map((obj, index) => (
                <React.Fragment key={index}>{renderComponent(obj)}</React.Fragment>
            ))}
        </>
    );
};

export default UIGenerator;
